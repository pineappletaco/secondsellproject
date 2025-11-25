import { useState, useEffect } from 'react' // 從 React 匯入 Hook 以使用狀態與生命週期
import './App.css' // 匯入全域樣式檔讓頁面符合設計

function App() { // 定義 App 函式型元件作為前端入口
  const [products, setProducts] = useState([]) // products 儲存商品列表，setProducts 用於更新
  const [name, setName] = useState('') // name 儲存商品名稱輸入框內容
  const [price, setPrice] = useState('') // price 儲存商品價格輸入框內容（字串方便綁定）
  const [description, setDescription] = useState('') // description 儲存商品描述輸入框內容
  const [imageUrl, setImageUrl] = useState('') // imageUrl 儲存商品圖片網址輸入框內容
  const [isSubmitting, setIsSubmitting] = useState(false) // isSubmitting 指示是否正在送出表單以避免連點

  const fetchProducts = () => { // 封裝取得商品列表的流程，方便重複呼叫
    return fetch('http://localhost:8080/api/products') // 向後端取得所有商品資料
      .then((res) => { // 解析 fetch 回傳結果
        if (!res.ok) throw new Error('Network response was not ok') // 若 HTTP 狀態非 2xx 則丟出錯誤
        return res.json() // 將回應解析為 JSON 陣列
      })
      .then((data) => setProducts(data)) // 將成功取得的商品資料寫入狀態
      .catch((error) => { // 捕捉任何錯誤進行處理
        console.error('Fetch error:', error) // 在主控台顯示錯誤訊息協助除錯
        setProducts([]) // 保證失敗時 products 仍為陣列避免渲染崩潰
      })
  } // 結束 fetchProducts 定義

  useEffect(() => { // 使用 useEffect 在元件掛載後立即抓取商品
    fetchProducts() // 呼叫上方封裝函式以取得初始商品列表
  }, []) // 依賴陣列為空表示僅在初次渲染執行一次

  const handleSubmit = async (event) => { // 定義送出表單時的處理邏輯
    event.preventDefault() // 阻止瀏覽器預設提交行為以避免重新整理
    if (isSubmitting) return // 若正在送出則直接忽略避免重複請求
    setIsSubmitting(true) // 設定旗標為 true 以鎖定表單
    try { // 使用 try/catch 捕捉 fetch 錯誤
      const response = await fetch('http://localhost:8080/api/products', { // 向後端送出新增商品請求
        method: 'POST', // 指定 HTTP 方法為 POST
        headers: { 'Content-Type': 'application/json' }, // 通知伺服器主體為 JSON
        body: JSON.stringify({ // 將表單資料序列化成 JSON 字串
          name, // 商品名稱欄位
          price, // 商品價格欄位（後端以 BigDecimal 解析）
          description, // 商品描述欄位
          imageUrl, // 商品圖片網址欄位
        }),
      })
      if (!response.ok) throw new Error('Failed to create product') // 若回應非成功狀態則丟出錯誤
      setName('') // 清空商品名稱輸入框
      setPrice('') // 清空價格輸入框
      setDescription('') // 清空描述輸入框
      setImageUrl('') // 清空圖片網址輸入框
      await fetchProducts() // 重新抓取商品列表以顯示最新資料
    } catch (error) { // 捕捉與處理錯誤
      console.error('Submit error:', error) // 將錯誤輸出至主控台
    } finally { // 無論成功或失敗都會執行的區塊
      setIsSubmitting(false) // 將提交狀態還原為可再度送出
    }
  } // 結束 handleSubmit 定義

  return ( // JSX 回傳頁面結構
    <div className="App"> {/* 最外層容器，方便套用樣式 */}
      <h1>🛒 二手交易平台</h1> {/* 頁面標題 */}

      <form onSubmit={handleSubmit} style={{ marginBottom: '2em' }}> {/* 新增商品表單，送出時呼叫 handleSubmit */}
        <div style={{ marginBottom: '0.5em' }}> {/* 每個欄位加入間距 */}
          <label style={{ display: 'block', marginBottom: '0.25em' }}>商品名稱</label> {/* 欄位標籤 */}
          <input
            type="text" // 文字輸入框
            value={name} // 綁定 name 狀態
            onChange={(e) => setName(e.target.value)} // 每次輸入更新狀態
            required // 強制必填避免送出空值
          />
        </div>
        <div style={{ marginBottom: '0.5em' }}>
          <label style={{ display: 'block', marginBottom: '0.25em' }}>價格</label>
          <input
            type="number" // 數值輸入框確保輸入為數字
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="0" // 禁止負數價格
            step="0.01" // 允許兩位小數
            required
          />
        </div>
        <div style={{ marginBottom: '0.5em' }}>
          <label style={{ display: 'block', marginBottom: '0.25em' }}>描述</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: '0.5em' }}>
          <label style={{ display: 'block', marginBottom: '0.25em' }}>圖片網址</label>
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </div>
        <button type="submit" disabled={isSubmitting}> {/* 送出按鈕避免重複點擊 */}
          {isSubmitting ? '上架中...' : '上架商品'} {/* 根據狀態顯示不同文字 */}
        </button>
      </form>

      {products.length === 0 ? ( // 根據商品數量決定顯示內容
        <p>目前沒有任何商品，資料庫是空的。</p> // 無資料提示
      ) : (
        <ul> {/* 商品列表 */}
          {products.map((product) => ( // 逐一渲染每個商品
            <li key={product.id} style={{ marginBottom: '1.5em' }}> {/* 每筆商品使用 li 包裹 */}
              <div><strong>名稱：</strong>{product.name}</div> {/* 顯示商品名稱 */}
              <div><strong>描述：</strong>{product.description}</div> {/* 顯示商品描述 */}
              <div><strong>價格：</strong>{product.price}</div> {/* 顯示商品價格 */}
              {product.imageUrl ? ( // 若有圖片網址則顯示圖片
                <img
                  src={product.imageUrl} // 圖片來源網址
                  alt={product.name} // 使用商品名稱作為替代文字
                  style={{ width: '100px', marginTop: '0.5em' }} // 設定固定寬度及上方間距
                />
              ) : null} {/* 無圖片則不渲染 */}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App // 將 App 元件匯出供 Vite 入口檔使用
