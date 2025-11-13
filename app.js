var age = +prompt("Enter your age")


if(age <= 12){
    console.log('Child');
    

}else if(age <= 19){

    console.log('Teenager');
    

}else if(age <= 59){
    console.log('Adult');
    

}else if(age >= 60){
    console.log('Senior citizen');
    

}else{
    console.log('Invaild input');
    
}