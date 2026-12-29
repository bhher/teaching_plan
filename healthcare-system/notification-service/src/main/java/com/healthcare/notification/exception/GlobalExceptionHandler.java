package com.healthcare.notification.exception;import org.springframework.http.ResponseEntity;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestControllerAdvice public class GlobalExceptionHandler{
  @ExceptionHandler(ApiException.class) public ResponseEntity<?> a(ApiException e){return ResponseEntity.status(e.getStatus()).body(Map.of("message",e.getMessage()));}
  @ExceptionHandler(Exception.class) public ResponseEntity<?> e(Exception e){return ResponseEntity.internalServerError().body(Map.of("message",e.getMessage()==null?"서버 오류":e.getMessage()));}
}