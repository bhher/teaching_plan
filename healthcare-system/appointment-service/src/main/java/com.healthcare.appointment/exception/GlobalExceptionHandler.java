package com.healthcare.appointment.exception;import org.springframework.http.ResponseEntity;import org.springframework.web.bind.*;import org.springframework.web.bind.annotation.*;import java.util.Map;
@RestControllerAdvice public class GlobalExceptionHandler{
  @ExceptionHandler(ApiException.class) public ResponseEntity<?> a(ApiException e){return ResponseEntity.status(e.getStatus()).body(Map.of("message",e.getMessage()));}
  @ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<?> v(MethodArgumentNotValidException e){
    String m=e.getBindingResult().getFieldErrors().stream().findFirst().map(x->x.getField()+": "+x.getDefaultMessage()).orElse("유효성 검사 실패");
    return ResponseEntity.badRequest().body(Map.of("message",m));}
  @ExceptionHandler(Exception.class) public ResponseEntity<?> e(Exception e){return ResponseEntity.internalServerError().body(Map.of("message",e.getMessage()==null?"서버 오류":e.getMessage()));}
}