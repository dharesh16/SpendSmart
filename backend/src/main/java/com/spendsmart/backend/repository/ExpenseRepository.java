package com.spendsmart.backend.repository;

import com.spendsmart.backend.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findByUserId(Long userId);

    /** Newest first; id breaks ties so the order is stable. */
    List<Expense> findByUserIdOrderByDateDescIdDesc(Long userId);

    /** Used for delete so a user can only ever touch their own rows. */
    Optional<Expense> findByIdAndUserId(Long id, Long userId);
}
