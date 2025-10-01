package com.userenity.repository;

import com.userenity.model.Appointment;
import com.userenity.model.AppointmentStatus;
import com.userenity.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatientOrderByScheduledAtDesc(User patient);
    List<Appointment> findByProfessionalOrderByScheduledAtDesc(User professional);
    List<Appointment> findByPatientAndStatus(User patient, AppointmentStatus status);
    List<Appointment> findByProfessionalAndStatus(User professional, AppointmentStatus status);
    List<Appointment> findByProfessionalAndScheduledAtBetween(User professional, LocalDateTime start, LocalDateTime end);
}
