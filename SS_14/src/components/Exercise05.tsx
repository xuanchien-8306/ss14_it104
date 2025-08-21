import { Component, type ChangeEvent } from 'react'
import "./b5.css"; 

interface Exercise05State{
    productCode: string;
    productName: string;
    price: number;
    quantity: number;
}
export default class Exercise05 extends Component<{}, Exercise05State> {
    constructor(props:{}){
        super(props);
        this.state = {
            productCode:"",
            productName:"",
            price:0,
            quantity:1,
        }
    }

    // Hàm thay đổi giá trị khi người dùng nhập vào input/select
    handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const{name, value} = e.target;
        this.setState({[name]: value} as any);  
    }

    // Hàm xử lý khi nhấn submit
    handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Dữ liệu sản phẩm: ",this.state);
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h2>Thêm mới sản phẩm</h2>
        <div>
            {/* Mã sản phẩm */}
        <div>
          <label>Mã sản phẩm:</label>
          <input
            type="text"
            name="productCode"
            value={this.state.productCode}
            onChange={this.handleChange}
          />
        </div>

        {/* Tên sản phẩm */}
        <div>
          <label>Tên sản phẩm:</label>
          <input
            type="text"
            name="productName"
            value={this.state.productName}
            onChange={this.handleChange}
          />
        </div>

        {/* Giá */}
        <div>
          <label>Giá:</label>
          <input
            type="number"
            name="price"
            value={this.state.price}
            onChange={this.handleChange}
          />
        </div>

        {/* Số lượng */}
        <div>
          <label>Số lượng:</label>
          <select
            name="quantity"
            value={this.state.quantity}
            onChange={this.handleChange}
          >
            <option value="1">1</option>
            <option value="5">5</option>
            <option value="10">10</option>
          </select>
        </div>

        {/* Nút Submit */}
        <button type="submit">Đăng ký</button>
        </div>
      </form>
    )
  }
}
