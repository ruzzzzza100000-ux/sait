// =====================================
// 🏁 2ГИС RACE
// ОСНОВНАЯ ЛОГИКА
// =====================================


// СОСТОЯНИЕ

let raceData = JSON.parse(
localStorage.getItem("gisRaceData")
)
||
{
    groups:{},
    personal:{},
    history:[]
};



// ИНИЦИАЛИЗАЦИЯ

groups.forEach(g=>{

    if(!raceData.groups[g]){
        raceData.groups[g]=0;
    }

});


mpp.forEach(m=>{

    if(!raceData.personal[m]){
        raceData.personal[m]=0;
    }

});



let lastAction = null;




// =====================================
// АДМИНКА
// =====================================


function login(){

let pass =
document.getElementById("adminPassword").value;


if(pass===ADMIN_PASSWORD){

document.getElementById("loginBlock").style.display="none";

document.getElementById("adminPanel").style.display="block";


alert("Доступ открыт 🔥");


changeType();


}

else{

alert("Неверный пароль");

}


}





// =====================================
// СМЕНА ТИПА ЗАЧЁТА
// =====================================


function changeType(){


let type =
document.getElementById("contestType").value;


let select =
document.getElementById("person");

select.innerHTML="";



let list =
type==="group"
?
groups
:
mpp;



list.forEach(item=>{


let option =
document.createElement("option");


option.value=item;

option.textContent=item;


select.appendChild(option);


});



renderChecks();


}





// =====================================
// ЧЕКБОКСЫ
// =====================================


function renderChecks(){


let block =
document.getElementById("checks");


block.innerHTML="";



let type =
document.getElementById("contestType").value;



let metrics =
type==="group"
?
groupMetrics
:
personalMetrics;



Object.entries(metrics)
.forEach(([name,value])=>{


block.innerHTML+=`

<label class="check">

<input type="checkbox" value="${value}">

${name}

<strong>
+${value}
</strong>


</label>

`;

});


}







// =====================================
// НАЧИСЛЕНИЕ
// =====================================


function addResult(){


let type =
document.getElementById("contestType").value;



let person =
document.getElementById("person").value;



let date =
document.getElementById("date").value;



let points=0;



document
.querySelectorAll("#checks input")
.forEach(c=>{


if(c.checked){

points+=Number(c.value);

}


});



if(points===0){

alert("Выберите показатели");

return;

}





if(type==="group"){


raceData.groups[person]+=points;


}


else{


raceData.personal[person]+=points;


}





lastAction={

type:type,

person:person,

points:points

};




raceData.history.push({

date:date,

type:type,

name:person,

points:points

});




save();


render();


alert(

person+
" получил(а) +"+
points+
" баллов 🚀"

);


}





// =====================================
// ОТМЕНА
// =====================================


function undo(){


if(!lastAction){

alert("Нет действий");

return;

}


let a=lastAction;



if(a.type==="group"){

raceData.groups[a.person]-=a.points;

}

else{

raceData.personal[a.person]-=a.points;

}



raceData.history.pop();


save();

render();



lastAction=null;


}




// =====================================
// СОХРАНЕНИЕ
// =====================================


function save(){

localStorage.setItem(

"gisRaceData",

JSON.stringify(raceData)

);

}





// =====================================
// ГРУППОВОЙ РЕЙТИНГ
// =====================================


function renderGroups(){


let box =
document.getElementById("groupRanking");


let track =
document.getElementById("raceTrack");



box.innerHTML="";

track.innerHTML="";



let rating =
Object.entries(raceData.groups)
.sort((a,b)=>b[1]-a[1]);




rating.forEach((item,index)=>{


let percent =
Math.min(item[1],100);



track.innerHTML+=`

<div class="race-item">


<div class="car">

🏎️

</div>


<b>
${index+1}. ${item[0]}
</b>


<div class="track">

<div class="progress"

style="width:${percent}%">

${item[1]} баллов

</div>


</div>


</div>

`;





box.innerHTML+=`

<div class="rank-card">


<div class="rank-name">

${index+1} место
<br>

${item[0]}

</div>



<div class="points">

${item[1]}

</div>



</div>

`;



});


}






// =====================================
// ЛИЧНЫЙ РЕЙТИНГ
// =====================================


function renderPersonal(){


let box =
document.getElementById("personalRanking");



box.innerHTML="";



let rating =
Object.entries(raceData.personal)
.sort((a,b)=>b[1]-a[1]);



rating
.slice(0,10)
.forEach((item,index)=>{


box.innerHTML+=`

<div class="rank-card">


<div class="rank-name">

${index+1}.

${item[0]}

</div>


<div class="points">

${item[1]}

</div>


</div>


`;

});


}





// =====================================
// ИСТОРИЯ
// =====================================


function renderHistory(){


let box =
document.getElementById("history");


box.innerHTML="";



raceData.history
.slice()
.reverse()
.forEach(h=>{


box.innerHTML+=`

<tr>

<td>${h.date}</td>

<td>

${h.type==="group"
?
"🏆 Группа"
:
"🥇 МПП"}

</td>

<td>${h.name}</td>

<td>
+${h.points}
</td>


</tr>

`;


});


}






// =====================================
// ЛИДЕРЫ ДНЯ
// =====================================


function renderDaily(){


let box =
document.getElementById("dailyLeaders");


let today =
raceData.history
.filter(x=>x.date==="31 июля");



let result={};



today.forEach(x=>{


if(!result[x.name])
result[x.name]=0;


result[x.name]+=x.points;


});



let sorted =
Object.entries(result)
.sort((a,b)=>b[1]-a[1]);



box.innerHTML="";


sorted.slice(0,3)
.forEach((x,i)=>{


box.innerHTML+=`

<div class="rank-card">

${i+1}.
${x[0]}

<b>
+${x[1]}
</b>

</div>

`;

});


}





// =====================================
// ТАЙМЕР
// =====================================


function timer(){


let end =
new Date("July 31, 2026 23:59:59");


let now =
new Date();


let diff =
end-now;



if(diff<0){

document.getElementById("timer").innerHTML=
"🏁 Гонка завершена";


return;

}



let days =
Math.floor(diff/86400000);



let hours =
Math.floor(diff/3600000)%24;


let mins =
Math.floor(diff/60000)%60;


let sec =
Math.floor(diff/1000)%60;



document.getElementById("timer").innerHTML=

days+" дней "+
hours+":"+
mins+":"+
sec;


}





// =====================================
// ОЧИСТКА
// =====================================


function clearAll(){


if(confirm("Удалить все результаты?")){


localStorage.removeItem("gisRaceData");


location.reload();


}


}





// =====================================
// ОБНОВЛЕНИЕ
// =====================================


function render(){


renderGroups();

renderPersonal();

renderHistory();

renderDaily();


}




setInterval(timer,1000);


timer();

render();
