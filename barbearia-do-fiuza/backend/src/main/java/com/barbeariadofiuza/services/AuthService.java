package com.barbeariadofiuza.services;

import com.barbeariadofiuza.dtos.*;
import com.barbeariadofiuza.repositories.UsuarioRepository;
import com.barbeariadofiuza.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UsuarioRepository usuarioRepository;

    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getSenha()));
        String token = jwtUtil.generateToken(request.getEmail());
        var usuario = usuarioRepository.findByEmail(request.getEmail()).orElseThrow();
        return new LoginResponse(token, usuario.getNome(), usuario.getEmail());
    }
}
