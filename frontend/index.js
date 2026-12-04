var users=[
    {
        "name":"rami",
        "gender":"Male",
        "image":"jone.jpeg"
    },
    {
        "name":"Manaswini",
        "gender":"Female",
        "image":"jane.jpeg"
    }
]

var curId=0;

function toggleUser(){
    curId=(curId+1)%users.length;
    var userImage=document.getElementById("userImage");
    var userName=document.getElementById("userName");
    var userGender=document.getElementById("userGender");

    userImage.src=users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;

}

function randomUser(){
    fetch("http://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userImage=document.getElementById("userImage");
        var userName=document.getElementById("userName");
        var userGender=document.getElementById("userGender");

        userImage.src=data.results[0].picture.medium;
        userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;
        userGender.innerHTML=data.results[0].gender;
    })
    .catch(function(err){
        console.log(err);
    })
}
function MyrandomUser(){
    fetch("http://localhost:3000/api/users/randomuser")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userImage=document.getElementById("userImage");
        var userName=document.getElementById("userName");
        var userGender=document.getElementById("userGender");
        userImage.src=data.image;
        userName.innerHTML=data.name;
        userGender.innerHTML=data.gender;
    })
    .catch(function(err){
        console.log(err);
    })
}