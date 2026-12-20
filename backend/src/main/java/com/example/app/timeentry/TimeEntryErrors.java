package com.example.app.timeentry;

import com.example.app.web.TraceIdFilter;
import org.springframework.context.support.DefaultMessageSourceResolvable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

/** Every error of the time-entry endpoints is RFC 9457 problem details carrying the request id. */
@RestControllerAdvice(
    assignableTypes = {
      TimeEntryController.class,
      com.example.app.entry.EntryController.class,
      com.example.app.entry.DailyTotalsController.class,
      com.example.app.week.WeekLockController.class
    })
public class TimeEntryErrors extends ResponseEntityExceptionHandler {

  @ExceptionHandler(TimeEntryException.class)
  ResponseEntity<Object> refused(TimeEntryException e, WebRequest request) {
    ProblemDetail problem = ProblemDetail.forStatusAndDetail(e.status(), e.getMessage());
    return handleExceptionInternal(e, problem, new HttpHeaders(), e.status(), request);
  }

  @Override
  protected ResponseEntity<Object> handleMethodArgumentNotValid(
      MethodArgumentNotValidException e,
      HttpHeaders headers,
      HttpStatusCode status,
      WebRequest request) {
    String detail =
        e.getAllErrors().stream()
            .map(DefaultMessageSourceResolvable::getDefaultMessage)
            .sorted()
            .reduce((a, b) -> a + " " + b)
            .orElse("The entry is not valid.");
    ProblemDetail problem = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, detail);
    return handleExceptionInternal(e, problem, headers, HttpStatus.BAD_REQUEST, request);
  }

  @Override
  protected ResponseEntity<Object> handleExceptionInternal(
      Exception e, Object body, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
    ResponseEntity<Object> answer = super.handleExceptionInternal(e, body, headers, status, request);
    if (answer != null && answer.getBody() instanceof ProblemDetail problem) {
      problem.setProperty("requestId", TraceIdFilter.currentRequestId());
    }
    return answer;
  }
}
