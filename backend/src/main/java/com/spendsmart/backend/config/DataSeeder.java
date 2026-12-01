package com.spendsmart.backend.config;

import com.spendsmart.backend.entity.Category;
import com.spendsmart.backend.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import java.util.List;

/** Makes sure the 4 fixed categories exist, so a brand-new database works without running SQL by hand. */
@Component
@RequiredArgsConstructor
public class DataSeeder implements ApplicationRunner {

    private final CategoryRepository categoryRepository;

    @Override
    public void run(ApplicationArguments args) {
        if (categoryRepository.count() > 0) {
            return;
        }
        for (String name : List.of("Food", "Travel", "Bills", "Others")) {
            Category category = new Category();
            category.setName(name);
            categoryRepository.save(category);
        }
    }
}
