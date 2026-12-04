var users=[
    {
        "name":"Srikar",
        "gender":"Male",
        "image":"john.png"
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