package com.spendsmart.backend.controller;

import com.spendsmart.backend.dto.SummaryResponse;
import com.spendsmart.backend.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    /** GET /api/dashboard/summary  or  GET /api/dashboard/summary?month=2026-06 */
    @GetMapping("/summary")
    public ResponseEntity<SummaryResponse> getSummary(Principal principal,
                                                      @RequestParam(required = false) String month) {
        return ResponseEntity.ok(dashboardService.getSummary(principal.getName(), month));
    }
}
