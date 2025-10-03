

localStorage.clear(name)
localStorage.setItem("UserInfo" , "{name:pratik , age: 25, rollNo:5505 , school:jdiet}")

const data = localStorage.getItem("UserInfo")
const data1 = JSON.stringify(data)
const userDATA = JSON.parse(data1);
localStorage.clear("UserInfo")