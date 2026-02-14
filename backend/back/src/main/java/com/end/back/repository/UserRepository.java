package com.end.back.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.end.back.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
}