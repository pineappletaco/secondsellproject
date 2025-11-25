package sceondsellproject.backend.product; // 定義此類別所屬的套件，方便 Spring Boot 自動掃描

import jakarta.persistence.Column;
import jakarta.persistence.Entity; // 匯入 @Entity 註解以將類別標記為 JPA 實體
import jakarta.persistence.GeneratedValue; // 匯入 @GeneratedValue 以定義主鍵的生成策略
import jakarta.persistence.GenerationType; // 匯入 GenerationType 列舉以指定主鍵生成方式
import jakarta.persistence.Id; // 匯入 @Id 註解以標記主鍵欄位
import jakarta.persistence.Table; // 匯入 @Table 註解以指定資料表名稱
import lombok.Data; // 匯入 Lombok @Data 以自動生成常用方法

@Entity // 將 Product 類別標記為 JPA 實體，對應資料庫中的一張表
@Table(name = "products") // 指定對應的資料表名稱為 products
@Data // 由 Lombok 自動生成 getter、setter、equals、hashCode、toString 等方法
public class Product { // 宣告 Product 類別，代表商品資料

    @Id // 標記 id 欄位為主鍵
    @GeneratedValue(strategy = GenerationType.IDENTITY) // 設定主鍵採用資料庫自動遞增策略
    private Long id; // 商品唯一識別碼欄位，對應 BIGSERIAL

    private String name; // 商品名稱欄位，儲存商品標題

    @Column(columnDefinition = "TEXT")
    private String description; // 商品描述欄位，儲存詳細內容

    private java.math.BigDecimal price; // 商品價格欄位，使用 BigDecimal 避免精度問題

    @Column(columnDefinition = "TEXT") //用來儲存較長的文字，可以不受255長度限制
    private String imageUrl; // 商品圖片網址欄位，儲存圖片的可公開存取路徑
} // 結束 Product 類別定義

