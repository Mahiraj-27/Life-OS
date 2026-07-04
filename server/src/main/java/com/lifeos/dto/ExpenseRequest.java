package com.lifeos.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class ExpenseRequest {

    @NotBlank(message = "Expense title is required")
    private String title;

    @Min(0)
    private double amount;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Type is required")
    @Pattern(regexp = "income|expense", message = "Type must be either 'income' or 'expense'")
    private String type;

    @NotBlank(message = "Date is required")
    private String date; // YYYY-MM-DD format

    private String note;
}
