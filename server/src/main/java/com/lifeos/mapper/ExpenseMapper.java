package com.lifeos.mapper;

import com.lifeos.document.Expense;
import com.lifeos.dto.ExpenseRequest;
import com.lifeos.dto.ExpenseResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface ExpenseMapper {
    ExpenseResponse toResponse(Expense expense);
    Expense toDocument(ExpenseRequest request);
    void updateDocumentFromRequest(ExpenseRequest request, @MappingTarget Expense expense);
}
