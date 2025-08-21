import { Component } from 'react'
import './b6.css'
interface Exercise06State{
    gender: string,
    submitted: string
}

export default class Exersice06 extends Component<{}, Exercise06State> {
    constructor(props: {}){
        super(props);
        this.state = {
            gender: "",
            submitted: ""
        }
    }
    // khi chọn radio
    hadleChange = (event: React.ChangeEvent<HTMLInputElement>) =>{
        this.setState({gender: event.target.value})
    }

    //khi submit form
    handleSubmit = (event: React.FormEvent) =>{
        event.preventDefault();
        this.setState({submitted: this.state.gender})
    }
    render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit} className='formB6'>
            <h3>Giới tính: {this.state.submitted && this.state.submitted}</h3>
            <label className='labelB6'>
                <input className='inputB6' type="radio" value="Nam" checked={this.state.gender === "Nam"} onChange={this.hadleChange}/>
                Nam
            </label>
            <br />
            <label className='labelB6'>
                <input className='inputB6' type="radio" value="Nữ" checked={this.state.gender === "Nữ"} onChange={this.hadleChange}/>
                Nữ
            </label>
            <br />
            <label className='labelB6'>
                <input className='inputB6' type="radio" value="Khác" checked={this.state.gender === "Khác"} onChange={this.hadleChange} />
                Khác
            </label>
            <br />
            <button type='submit' className='buttonB6'>Submit</button>
        </form>

        
      </div>
    )
  }
}
