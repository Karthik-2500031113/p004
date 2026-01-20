import React, { Component } from 'react';
import './App.css';
import CourseCard from './CourseCard.jsx';
class App extends Component {
  constructor() {
    super();
    this.state = {courses: [
     {name:"Data Structures and Algorithms ",duration :"40 hours", price: "$100", img:"1.jpg"},
     {name:"Java Programming ",duration :"50 hours", price: "$200", img:"2.jpg"},
      {name:"React JS",duration :"60 hours", price: "$150", img:"3.jpg"},
      {name:"Machine Learning",duration :"80 hours", price: "$300", img:"5.jpg"}
    ]};
  }
  render() {
    const {courses} = this.state;
    return (
      <div className ="app">
        <div className="header">Course Catalog</div>
        <div className="section">
         {courses.map((data) => (
          <CourseCard data={data} />
         ))}
        </div>  
        <div className="footer">Copyright @ 2026. All rights reserved.</div>      
      </div>
    );
  }
}
export default App;
