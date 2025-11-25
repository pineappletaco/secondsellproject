package sceondsellproject.backend.product; // 定義 Repository 所在的套件以利 Spring 掃描

import org.springframework.data.jpa.repository.JpaRepository; // 匯入 JpaRepository 以取得 CRUD 能力

public interface ProductRepository extends JpaRepository<Product, Long> { // 宣告介面繼承 JpaRepository 以操作 Product 實體
} // 介面無額外方法時保持空白即可

