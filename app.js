/*==================================== Question No 1 =========================================
currying function 
======================================= Answer =====================================*/
// function abc(a){
//     return function(b){
//         return function(c){
//             return a + b + c
//         }
//     }

// }
// let ans= abc(1)(2)(8)
// console.log(ans)
/*==================================== Question No 2 =========================================
event bubbling, eventpropagation and event capturing 
======================================= Answer =====================================*/
// let parent = document.getElementById('parent');
// let child = document.getElementById('child');
// function a(){
//     alert('i am parent function')
// }
// function b(eventt){
//     alert('i am child function')
//     eventt.stopPropagation()
// }
/*==================================== Question No 3 =========================================
call()
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 33,
//     city : 'karachi'
// }
// function abc(designation){
//     console.log(`My name is ${this.name} my age is ${this.age} my city is ${this.city} and 
//         my designation is ${designation}`)

// }
// abc.call(obj,'Developer')
/*==================================== Question No 4 =========================================
apply()
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 33
// }
// function abc(city){
// console.log(`My name is ${this.name} my age is ${this.age} and 
//     my city is ${city}`)
// }
// abc.apply(obj,['karachi'])
/*==================================== Question No 5 =========================================
bind()
======================================= Answer =====================================*/
// let obj = {
//     name : 'Ali',
//     age : 33
// }
// function abc(city){
// console.log(`My name is ${this.name} my age is ${this.age} and 
//     my city is ${city}`)
// }
// let ans = abc.bind(obj,'kohat');
// ans()
/*==================================== Question No 6 =========================================
new Set()
.add
.has 
.delete 
.clear 
.size
======================================= Answer =====================================*/
// let obj = new Set();
// obj.add('apple');
// obj.add('banana');
// obj.add('grapes');
// obj.add('apple');
// obj.add('orange');
// obj.add('apple');

// obj.delete('orange')
// // obj.clear()
// console.log(obj.has('banana'))

// console.log(obj)
// obj.forEach(element => {
//     console.log(element)
    
// });
/*==================================== Question No 7 =========================================
sort and comparison function
======================================= Answer =====================================*/
// let num = [2,2000,1,3,4,1039];
// let ans = num.sort((a,b)=>b -a);
// console.log(ans)
// let str = ['grapes','mango','apple','banana','guava'];
// console.log(str.sort())
/*==================================== Question No 8 =========================================
split 
convert string to array 
join()
convert array to string
======================================= Answer =====================================*/
// let str = 'my name is ilyas';
// let ans = str.split(' ');
// console.log(ans)

// let arr = ans.join(' ');
// console.log(arr)
/*==================================== Question No 9 =========================================
we give index number in .at() 
and it give us element existing in array
======================================= Answer =====================================*/
// let fruits = ['apple','banana','mango'];
// console.log(fruits.at(0))
/*==================================== Question No 10 =========================================
includes 
we write element in includes and check if element is existed in array or not 
if existed returns true else false
======================================= Answer =====================================*/
// let names = ['aslam','nbeel','ikram'];
// console.log(names.includes('nbeelg'));
/*==================================== Question No 11 =========================================
startWith and endWith
======================================= Answer =====================================*/
// let str = 'Aness';
// console.log(str.startsWith('a'))
// console.log(str.endsWith('s'))
/*==================================== Question No 12 =========================================
startWith and endWith
======================================= Answer =====================================*/
// let names = ['umer','asad','tajaml','aslam','habeel','arslan'];
// let ans = names.filter((item)=> item.startsWith('a'));
// console.log(ans);
// let fin = names.find((item)=> item.startsWith('a'));
// console.log(fin)
/*==================================== Question No 13 =========================================
this 
only refers the object where it belongs
======================================= Answer =====================================*/
// let obj = {
//     name : 'ali',
//     age : 33,
//     info(){
//         console.log(`My name is ${this.name} i am ${this.age} years old`)
//     }
// }
// obj.info()

// function testing(a){
//     console.log(a)

// }
/*==================================== Question No 14 =========================================

======================================= Answer =====================================*/
// let btn = document.getElementById('btn');
// function testing(){
//     let heading = document.getElementById('heading');
//     heading.className = 'heading'
// }
// btn.addEventListener('click',testing)

// //classList 
// let heading = document.getElementById('heading');
// //add
// function adding(){
//     heading.classList.add('heading')
// }
// //remove
// function removing(){
//     heading.classList.remove('heading')
// }
// //toggle
// function toggling(){
//     heading.classList.toggle('heading')
// }
/*==================================== Question No 15 =========================================
setAttributes
hasAttribute 
getAttribute
attributes.length
======================================= Answer =====================================*/
// let heading = document.getElementById('heading');
// //check existence 
// console.log(heading.hasAttribute('id'));
// console.log(heading.getAttribute('id'))
// heading.setAttribute('class','hOne')
// heading.setAttribute('class','hTwo')
// heading.removeAttribute('class');
// console.log(heading.attributes.length)

// console.log(heading)
/*==================================== Question No 16 =========================================
.toFixed 
rounds also 
======================================= Answer =====================================*/
// let num = 345.85860595;
// console.log(num)
// console.log(num.toFixed(0))
/*==================================== Question No 17 =========================================
converting number to string
.toString();
String 
num + ''

======================================= Answer =====================================*/
// let num = 343;

// console.log(num,typeof num)
// // let ans = num.toString();
// // let ans = num + '';
// let ans = String(num)
// console.log(ans,typeof ans)
/*==================================== Question No 18 =========================================
string to number 
+()
Number()
parseInt()
parseFloat()
======================================= Answer =====================================*/
// let num = '24325.768786';
// console.log(num,typeof num)
// // let converting = +(num);
// // let converting = Number(num)
// // let converting = parseFloat(num)
// let converting = parseInt(num)
// console.log(converting,typeof converting)
/*==================================== Question No 19 =========================================
.toLowerCase and toUpperCase 
======================================= Answer =====================================*/
// let nam = 'AzIzUllAh';
// let ans = nam.toLocaleLowerCase();
// let ans2 = nam.toUpperCase();
// console.log(ans);
// console.log(ans2)


// let arr = ['aslam','inam','saleem','habib'];
// console.log(arr);
// let mp = arr.map((item)=>{
//     return item.slice(0,1).toUpperCase()+ item.slice(1).toLocaleLowerCase()
// })
// console.log(mp)
/*==================================== Question No 20 =========================================
Math.round, ceil and floor
======================================= Answer =====================================*/
// let num = 43.098;
// console.log(num)
// // let ans = Math.round(num);
// // let ans = Math.floor(num)
// let ans = Math.ceil(num)
// console.log(ans)
/*==================================== Question No 21 =========================================
math.random() 
======================================= Answer =====================================*/
// setInterval(() => {
//     let fruits = ['apple','banana','mango','grapes'];
// let num = Math.floor(Math.random()* fruits.length);
// if(num > fruits.length){
//     num = 0
// }
// console.log(fruits[num])
    
// }, 1000);
/*==================================== Question No 22 =========================================
math.abs and math.sqrt()
======================================= Answer =====================================*/
// let num = 9;
// console.log(Math.sqrt(num))
// let val = -897987.34
// console.log(Math.abs(val))
/*==================================== Question No 23 =========================================
ternary operator 
it is short of if/else statement
======================================= Answer =====================================*/
// let age = prompt('age');
// let ans = (age > 20)?('eligible'):('not eligible');
// console.log(ans)
/*==================================== Question No 24 =========================================
for loop and nested for loop
======================================= Answer =====================================*/
// for(let i = 1; i <=5; i++){
//     console.log(i)
//     for(let j = 5; j <=8;j++){
//         console.log(j)
//     }
// }
/*==================================== Question No 25 =========================================
\n is metacharacter 
it is used for line break in js
======================================= Answer =====================================*/
// let a = 'i am learnig \n javascript';
// console.log(a)
/*==================================== Question No 26 =========================================
null & undefined
======================================= Answer =====================================*/
// let a; 
// console.log(a);
// let b = null;
// console.log(b)

/*==================================== Question No 27 =========================================
date and time
======================================= Answer =====================================*/
// let current = new Date();
// console.log(current)
// console.log(current.getTime())
// console.log(current.toLocaleDateString())
// console.log(current.toLocaleTimeString())
// console.log(current.toLocaleString())
// console.log(current.getHours());
// console.log(current.getMinutes());
// console.log(current.getSeconds());
// console.log(current.getMilliseconds());
// console.log(current.getFullYear())
// current.setDate(12);
// current.setMonth(0);
// current.setHours(2);
// current.setMinutes(54)
// console.log(current)
/*==================================== Question No 28 =========================================
post/pre increment/decrement
======================================= Answer =====================================*/
// let num = 3;
// // console.log(num++)
// // console.log(num++)
// console.log(num--)
// console.log(num--)

// let a = 5;
// // console.log(--a) 
// console.log(++a)
/*==================================== Question No 29 =========================================
mutable data type
======================================= Answer =====================================*/
//data types 
//primitive data types 
//non primitive data types

// the data type that has single value is called primitive data type 
//1.number 2.string 3.boolean 4.null 5.undefined 6.bigInt 7.symbol
/* let num = 323;
let str = 'hello';
let isEligible = false;
let leng = null;
let salary;
console.log(salary
)
let sym = Symbol('id');
console.log(sym);
// let numb = 9780907n */
// console.log(numb)
/*==================================== Question No 30 =========================================

======================================= Answer =====================================*/
//having multiple value like array and object are called 
//mutable data type 
// let arr = [1,2,44,33];
// let obj = {
//     name : 'ali',
//     age  : 33,
//     city : 'karachi'
// }
/*==================================== Question No 31 =========================================
difference among local /session and cookies
======================================= Answer =====================================*/
//local storage 
// we can store data 10mb in local storage 
//local storage work in html5
//we can access local storage in any tab in one system 
// we remove it ourselves
// we can store it in browser only

//session storage 
//we can store data 5mb in session storage 
//session storage work in html 5
// we can access it on only current tab when we move another tab it is remvoed atuo 
// it is removed auto when we move to any tab
// session storage is stored in browser only
//cookies 
//we can store data 4kb in cookies
//cookies work in html4 and html 5 both
// we can access it any where in one system
// we fix date and on fixed date it is removed auto
//we can store cookie in browser and server both
/*==================================== Question No 32 =========================================
indexof and lastIndexOf()
======================================= Answer =====================================*/
// let fruits = ['apple','banana','grapes','apple','orange'];
// console.log(fruits.indexOf('apple'));
// console.log(fruits.lastIndexOf('apple'))

/*==================================== Question No 33 =========================================
function types
======================================= Answer =====================================*/
//two types of function 
//1. custom function 
//2.built in function like .toFixed()

/*==================================== Question No 34 =========================================
difference among innerHtml,innerText and textContent
======================================= Answer =====================================*/
// let heading = document.getElementById('heading');
// // heading.innerHTML = '<i>i am learing <br> js</i>'
// // heading.innerText = '<i>i am learing <br> js</i>'
// // heading.textContent = '<i>i am learing <br> js</i>'

// console.log(heading.innerHTML)
// console.log(heading.innerText)
// console.log(heading.textContent)

/*==================================== Question No 35 =========================================
querySelector and querySelectorAll( )
it give us array and inslid an array give all elements
======================================= Answer =====================================*/
// let get = document.getElementById('ul');
// // console.log(get.querySelector()) 
// // console.log(quer
// let one = document.querySelector('li');
// console.log(one)
// let data = document.querySelectorAll('li');
// console.log(data)
// for(let i = 0;i < data.length;i++){
//     // console.log(data[i].innerHTML)
//     let an = data[i];
//     an.style.color = 'red'
// }
/*==================================== Question No 36 =========================================
NaN
======================================= Answer =====================================*/
// let str = 'hello';
// let num = 2;
// console.log(str/num)
/*==================================== Question No 37 =========================================
createElement, createTextNode and .appenChild
======================================= Answer =====================================*/
// let ul = document.getElementById('ul');
// let li = document.createElement('li');
// let liContent = document.createTextNode('i am learing js');
// li.appendChild(liContent);
// ul.appendChild(li)
/*==================================== Question No 38 =========================================
.replace and .replaceAll( )
======================================= Answer =====================================*/
// let str = 'what is your name, my name is Ali';
// // let upd = str.replace('name','title');
// let upd = str.replaceAll('name','title')
// console.log(str);
// console.log(upd)
/*==================================== Question No 39 =========================================
.focus()
======================================= Answer =====================================*/
// let get = document.getElementById('ipt');
// get.focus()
// let getTwo = document.getElementById('it');
// setTimeout(()=>{
//     getTwo.focus();
    
// },2000)

/*==================================== Question No 40 =========================================
.trim() ,.replace(/\s+/g,'')
======================================= Answer =====================================*/
// let h = ' i      am  learing     js ';

// console.log(h,h.length)
// let a = h.trim();
// console.log(a,a.length)
// let al = h.replace(/\s+/g,'')
// console.log(al,al.length)
/*==================================== Question No 41 =========================================
.flat()
======================================= Answer =====================================*/
// let arr = [1,2,[3,4,[6,7]],5]
// console.log(arr)
// let a = arr.flat(Infinity);
// console.log(a)
/*==================================== Question No 42 =========================================
falsy value 
0,-0,false,'',null,undefined,NaN
======================================= Answer =====================================*/
// the response 
//1.0,-0,false,'',NaN,undefined
// if(5){
//     console.log('not falsy value')
// }
// else{
//     console.log('falsy value')
// }
/*==================================== Question No 43 =========================================
eval
it is used to calculate multiple vaues in one time
======================================= Answer =====================================*/
// let a = 5;
// let b = 12;
// let ans = eval(a + b);
// console.log(ans)
// console.log(eval('3*2+8'))
/*==================================== Question No 44 =========================================
dom 
dom is bridge between html page and js page 
we can access all html elements using dom and create new elements and apply css,
we can get all control of html
//element node 
//all tags like h1,p,div span are element nodes

//textNode 
the text we write in html tag is called text node 

//three level of dom 
1.document 
2.html
3.head(title and links)
4.body(iside body all tags)


======================================= Answer =====================================*/
// let get = document.getElementById('parent');
// console.log(get.children)
/*==================================== Question No 45 =========================================
window.location.reload()
======================================= Answer =====================================*/
// let btn = document.getElementById('btn');
// function abc(){
//     window.location.reload()
// }
// btn.addEventListener('click',abc)
/*==================================== Question No 46 =========================================
charAt() is string method not apply on array
======================================= Answer =====================================*/
// let fruits =['apple','banana','mango'];
// // console.log(fruits.charAt(1)) 
// let n = fruits.join(' ');
// console.log(n.charAt(0))

// let fruits =['apple','banana','mango'];
// console.log(fruits.at(1))

/*==================================== Question No 47 =========================================

======================================= Answer =====================================*/
// class User {
//     constructor(name,age){
//         this.name = name;
//         this.age = age;

//     }
//     info(){
//         console.log(`my name is ${this.name} and i am ${this.age} years 
//             old and my city is ${this.city}`)
//     }
// }
// let ans = new User('Ali','33');
// let ans2 = new User('Ahmad',22)
// User.prototype.city = 'karachi';
// User.prototype.details = function(){
//     console.log(`my name is ${this.name} and my city is ${this.city}`)
// }
// ans.info();
// ans.details()
// ans2.info()


//constructor function 
// function Car(name,color){
//     this.name = name;
//     this.color = color;
//     this.model = this.model;
  
// }
// Car.prototype.model = 2022;
// Car.prototype.details = function(){
//     console.log(`my name is ${this.name} my color is ${this.color} and my model is ${this.model}`)
// }
// let ans = new Car('corolla','red')
// let ans2 = new Car('aqua','green')
// console.log(ans)
// console.log(ans2);
// ans2.details()
/*==================================== Question No 48 =========================================

======================================= Answer =====================================*/

/*==================================== Question No 49 =========================================

======================================= Answer =====================================*/

/*==================================== Question No 50 =========================================

======================================= Answer =====================================*/