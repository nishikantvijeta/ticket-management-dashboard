package com.ticket.ticketdashboard.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.ticket.ticketdashboard.service.ReportService;


import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/reports")
@CrossOrigin
public class ReportController {
	private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/summary")
    public Map<String, Long> summary(@RequestParam String groupBy) {
        return reportService.summaryBy(groupBy);
    }

    @GetMapping("/utilization")
    public Map<String, Object> utilization() {
        return reportService.utilization();
    }
}
