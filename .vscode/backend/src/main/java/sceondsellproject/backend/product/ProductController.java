package sceondsellproject.backend.product; // 定義控制器所在套件，確保 Spring 可自動掃描

import java.util.List; // 匯入 List 以表示多筆商品資料
import org.springframework.lang.NonNull; // 匯入 @NonNull 以強制參數不可為 null
import org.springframework.web.bind.annotation.CrossOrigin; // 匯入 @CrossOrigin 以設定跨來源允許
import org.springframework.web.bind.annotation.GetMapping; // 匯入 @GetMapping 以建立 GET 路由
import org.springframework.web.bind.annotation.PostMapping; // 匯入 @PostMapping 以建立 POST 路由
import org.springframework.web.bind.annotation.RequestBody; // 匯入 @RequestBody 以解析請求主體
import org.springframework.web.bind.annotation.RequestMapping; // 匯入 @RequestMapping 以設定基礎路徑
import org.springframework.web.bind.annotation.RestController; // 匯入 @RestController 以建立 REST 風格控制器

@RestController // 標註此類別為 REST 控制器，回傳值預設為 JSON
@RequestMapping("/api/products") // 設定控制器的基礎路徑為 /api/products
@CrossOrigin(origins = "http://localhost:5173") // 允許來自前端 Vite (5173) 的跨來源請求
public class ProductController { // 宣告 ProductController 類別

    private final ProductRepository productRepository; // 宣告不可變的 ProductRepository 供 CRUD 使用

    public ProductController(ProductRepository productRepository) { // 建構子注入 ProductRepository
        this.productRepository = productRepository; // 將注入的 repository 指派給成員變數
    } // 結束建構子

    @PostMapping // 定義處理 POST /api/products/ 的方法
    public Product createProduct(@RequestBody @NonNull Product product) { // 接收請求主體中的 Product JSON 並轉成實體，且宣告不得為 null
        return productRepository.save(product); // 透過 repository 儲存商品並回傳儲存結果
    } // 結束 createProduct 方法

    @GetMapping // 定義處理 GET /api/products/ 的方法
    public List<Product> getAllProducts() { // 回傳所有商品資料的清單
        return productRepository.findAll(); // 呼叫 repository 查詢所有商品並回傳
    } // 結束 getAllProducts 方法
} // 結束 ProductController 類別

