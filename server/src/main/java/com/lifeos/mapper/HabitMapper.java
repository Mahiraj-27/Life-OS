package com.lifeos.mapper;

import com.lifeos.document.Habit;
import com.lifeos.dto.HabitRequest;
import com.lifeos.dto.HabitResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;

@Mapper(componentModel = "spring")
public interface HabitMapper {

    @Mapping(target = "completedToday", source = "history", qualifiedByName = "mapCompletedToday")
    @Mapping(target = "completionPct", source = "history", qualifiedByName = "mapCompletionPct")
    HabitResponse toResponse(Habit habit);

    Habit toDocument(HabitRequest request);

    @Named("mapCompletedToday")
    default boolean mapCompletedToday(List<String> history) {
        if (history == null) {
            return false;
        }
        String today = LocalDate.now(ZoneId.systemDefault()).toString(); // Match system timezone
        return history.contains(today);
    }

    @Named("mapCompletionPct")
    default int mapCompletionPct(List<String> history) {
        if (history == null || history.isEmpty()) {
            return 0;
        }
        return (int) Math.min(100, Math.round((history.size() / 30.0) * 100));
    }
}
