package com.healthcare.notification.security;
import io.jsonwebtoken.Claims;import jakarta.servlet.*;import jakarta.servlet.http.*;import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;import org.springframework.web.filter.OncePerRequestFilter;import java.io.IOException;import java.util.List;
@Component @RequiredArgsConstructor public class JwtAuthFilter extends OncePerRequestFilter {
  private final JwtTokenProvider jwt;
  @Override protected void doFilterInternal(HttpServletRequest req,HttpServletResponse res,FilterChain chain) throws ServletException,IOException{
    String h=req.getHeader(HttpHeaders.AUTHORIZATION);
    if(h!=null&&h.startsWith("Bearer ")){String t=h.substring(7); if(jwt.validate(t)){Claims c=jwt.parse(t);
      UserPrincipal p=new UserPrincipal(Long.valueOf(c.getSubject()),String.valueOf(c.get("email")),String.valueOf(c.get("name")),String.valueOf(c.get("role")));
      SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(p,null,List.of(new SimpleGrantedAuthority("ROLE_"+p.role()))));}}
    chain.doFilter(req,res);}
}