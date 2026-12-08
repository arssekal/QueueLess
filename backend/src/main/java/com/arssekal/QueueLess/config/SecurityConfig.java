
package com.arssekal.QueueLess.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    DaoAuthenticationProvider authenticationProvider(UserDetailsService userDetailsService, PasswordEncoder passwordEncoder) {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);

        provider.setPasswordEncoder(passwordEncoder);
        return provider;
    }

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .cors(Customizer.withDefaults())
            .csrf(csrf -> csrf
                // Ticket issuance is public and does not use
                // the employee session for authentication.
                .ignoringRequestMatchers(request ->
                    "POST".equals(request.getMethod())
                    && "/api/tickets".equals(request.getServletPath())
                )
            )
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(
                    HttpMethod.POST, "/api/tickets"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/tickets/*",
                    "/api/queues/*/tickets"
                ).permitAll()

                .requestMatchers(
                    "/api/queues/*/call-next",
                    "/api/tickets/*/complete",
                    "/api/tickets/*/skip"
                ).hasRole("EMPLOYEE")

                .requestMatchers(
                    HttpMethod.GET, "/api/employees/me"
                ).hasRole("EMPLOYEE")

                .requestMatchers(
                    HttpMethod.GET, "/api/employees/me/services"
                ).hasRole("EMPLOYEE")

                .requestMatchers(
                    HttpMethod.GET, "/api/auth/csrf"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/employees/me/queues/*/snapshot"
                ).hasRole("EMPLOYEE")

                .anyRequest().denyAll()
            )
            
            .formLogin(form -> form
                .successHandler((request, response, authentication) ->
                    response.setStatus(204)
                )
                .failureHandler((request, response, exception) ->
                    response.sendError(401, "Invalid credentials")
                )
                .permitAll()
            ).logout(logout -> logout
                .logoutSuccessHandler((request, response, authentication) ->
                    response.setStatus(204)
                )
            );
        return http.build();
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        config.setAllowedOrigins(List.of(
            "http://localhost:5173"
        ));
        config.setAllowedMethods(List.of(
            "GET", "POST", "PATCH", "OPTIONS"
        ));
        config.setAllowedHeaders(List.of(
            "Content-Type", "X-CSRF-TOKEN"
        ));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", config);

        return source;
    }
}