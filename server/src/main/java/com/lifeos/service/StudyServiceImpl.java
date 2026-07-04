package com.lifeos.service;

import com.lifeos.document.StudySession;
import com.lifeos.document.Subject;
import com.lifeos.document.User;
import com.lifeos.dto.*;
import com.lifeos.exception.ResourceNotFoundException;
import com.lifeos.exception.UnauthorizedException;
import com.lifeos.mapper.StudySessionMapper;
import com.lifeos.mapper.SubjectMapper;
import com.lifeos.repository.StudySessionRepository;
import com.lifeos.repository.SubjectRepository;
import com.lifeos.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudyServiceImpl implements StudyService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SubjectRepository subjectRepository;

    @Autowired
    private StudySessionRepository studySessionRepository;

    @Autowired
    private SubjectMapper subjectMapper;

    @Autowired
    private StudySessionMapper studySessionMapper;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User session is invalid"));
    }

    private double round(double val) {
        return Math.round(val * 10.0) / 10.0;
    }

    @Override
    public StudyDashboardResponse getStudyDashboard(String email) {
        User user = getUserByEmail(email);
        List<Subject> subjects = subjectRepository.findByUserId(user.getId());

        LocalDate now = LocalDate.now(ZoneId.systemDefault());
        LocalDate monday = now.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        LocalDate sunday = now.with(TemporalAdjusters.nextOrSame(DayOfWeek.SUNDAY));
        Instant start = monday.atStartOfDay(ZoneId.systemDefault()).toInstant();
        Instant end = sunday.atTime(23, 59, 59).atZone(ZoneId.systemDefault()).toInstant();

        List<StudySession> weeklySessions = studySessionRepository.findByUserIdAndLoggedAtBetween(user.getId(), start, end);

        List<Double> weeklyStudyHours = new ArrayList<>();
        double[] hoursPerDay = new double[7];
        for (StudySession session : weeklySessions) {
            LocalDate sessionDate = LocalDate.ofInstant(session.getLoggedAt(), ZoneId.systemDefault());
            int dayIndex = sessionDate.getDayOfWeek().getValue() - 1; // Mon = 0, Sun = 6
            if (dayIndex >= 0 && dayIndex < 7) {
                hoursPerDay[dayIndex] += session.getMinutes() / 60.0;
            }
        }
        for (double h : hoursPerDay) {
            weeklyStudyHours.add(round(h));
        }

        double totalHoursLogged = round(subjects.stream().mapToDouble(Subject::getHoursLogged).sum());

        List<SubjectResponse> subjectResponses = subjects.stream()
                .map(subjectMapper::toResponse)
                .collect(Collectors.toList());

        return StudyDashboardResponse.builder()
                .subjects(subjectResponses)
                .weeklyStudyHours(weeklyStudyHours)
                .totalHoursLogged(totalHoursLogged)
                .build();
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public SubjectResponse createSubject(String email, SubjectRequest request) {
        User user = getUserByEmail(email);
        Subject subject = subjectMapper.toDocument(request);
        subject.setUserId(user.getId());
        subject.setHoursLogged(0.0);
        subject.setTodayHours(0.0);

        Subject savedSubject = subjectRepository.save(subject);
        return subjectMapper.toResponse(savedSubject);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public SubjectResponse updateSubject(String email, String subjectId, SubjectRequest request) {
        User user = getUserByEmail(email);
        Subject subject = subjectRepository.findByIdAndUserId(subjectId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Subject not found with ID: " + subjectId));

        subjectMapper.updateDocumentFromRequest(request, subject);
        Subject updatedSubject = subjectRepository.save(subject);
        return subjectMapper.toResponse(updatedSubject);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public void deleteSubject(String email, String subjectId) {
        User user = getUserByEmail(email);
        Subject subject = subjectRepository.findByIdAndUserId(subjectId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Subject not found with ID: " + subjectId));

        subjectRepository.delete(subject);
    }

    @Override
    @org.springframework.cache.annotation.CacheEvict(value = "dashboard", key = "#email")
    public StudySessionResponse logSession(String email, StudySessionRequest request) {
        User user = getUserByEmail(email);
        Subject subject = subjectRepository.findByIdAndUserId(request.getSubjectId(), user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Subject not found with ID: " + request.getSubjectId()));

        StudySession session = studySessionMapper.toDocument(request);
        session.setUserId(user.getId());
        StudySession savedSession = studySessionRepository.save(session);

        double hrs = request.getMinutes() / 60.0;
        subject.setHoursLogged(round(subject.getHoursLogged() + hrs));
        subject.setTodayHours(round(subject.getTodayHours() + hrs));
        subjectRepository.save(subject);

        user.setXp(user.getXp() + 25);
        user.setLevel((user.getXp() / 500) + 1);
        userRepository.save(user);

        return studySessionMapper.toResponse(savedSession);
    }
}
