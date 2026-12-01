package com.spendsmart.backend.repository;

import com.spendsmart.backend.entity.Income;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface IncomeRepository extends JpaRepository<Income, Long> {
    List<Income> findByUserId(Long userId);

    List<Income> findByUserIdOrderByDateDescIdDesc(Long userId);

    Optional<Income> findByIdAndUserId(Long id, Long userId);
}
