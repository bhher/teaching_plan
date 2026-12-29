package com.healthcare.patient.security;
import io.jsonwebtoken.Claims;import jakarta.servlet.*;import jakarta.servlet.http.*;
import lombok.RequiredArgsConstructor;import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;import java.util.List;
@Component @RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {
  private final JwtTokenProvider jwtTokenProvider;
  @Override protected void doFilterInternal(HttpServletRequest request,HttpServletResponse response,FilterChain filterChain)
      throws ServletException,IOException{
    String header=request.getHeader(HttpHeaders.AUTHORIZATION);
    if(header!=null && header.startsWith("Bearer ")){
      String token=header.substring(7);
      if(jwtTokenProvider.validate(token)){
        Claims c=jwtTokenProvider.parse(token);
        UserPrincipal p=new UserPrincipal(Long.valueOf(c.getSubject()),String.valueOf(c.get("email")),String.valueOf(c.get("name")),String.valueOf(c.get("role")));
        var auth=new UsernamePasswordAuthenticationToken(p,null,List.of(new SimpleGrantedAuthority("ROLE_"+p.role())));
        SecurityContextHolder.getContext().setAuthentication(auth);
      }
    }
    filterChain.doFilter(request,response);
  }
}