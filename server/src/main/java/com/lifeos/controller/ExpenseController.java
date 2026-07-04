package com.lifeos.controller;

import com.lifeos.dto.ExpenseRequest;
import com.lifeos.dto.ExpenseResponse;
import com.lifeos.dto.ExpensesDashboardResponse;
import com.lifeos.dto.MessageResponse;
import com.lifeos.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/v1/expenses")
public class ExpenseController {

    @Autowired
    private ExpenseService expenseService;

    @GetMapping
    public ResponseEntity<ExpensesDashboardResponse> getExpensesDashboard(Principal principal) {
        ExpensesDashboardResponse response = expenseService.getExpensesDashboard(principal.getName());
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<ExpenseResponse> createExpense(@Valid @RequestBody ExpenseRequest request, Principal principal) {
        ExpenseResponse response = expenseService.createExpense(principal.getName(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExpenseResponse> updateExpense(
            @PathVariable("id") String expenseId,
            @Valid @RequestBody ExpenseRequest request,
            Principal principal) {
        ExpenseResponse response = expenseService.updateExpense(principal.getName(), expenseId, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteExpense(@PathVariable("id") String expenseId, Principal principal) {
        expenseService.deleteExpense(principal.getName(), expenseId);
        return ResponseEntity.ok(new MessageResponse("Expense deleted successfully"));
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> exportExpenses(Principal principal) {
        byte[] csvBytes = expenseService.exportExpensesToCsv(principal.getName());
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType("text/csv"));
        headers.setContentDispositionFormData("attachment", "expenses.csv");
        headers.setContentLength(csvBytes.length);

        return new ResponseEntity<>(csvBytes, headers, HttpStatus.OK);
    }
}
