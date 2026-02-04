// qesetion 8) fuel cost
let liters=+prompt('enter liters');
let price=+prompt('enter price per liter');
let total=liters * price;
document.writeln(liters +"liters *" + price+" =" + total+ "<br>");

let paying=confirm( 'هل تريد ان تدفع كاش ');
if(paying==true){
     let descount=5/100 *total;
     total=total -descount;
     document.writeln("cash -5%" +"=" + total +"<br>")
}else{
    alert('ليس لديك خصم لانك لم تدفع كاش')
}
let vat=14/100 *total;
total= vat +total;
document.writeln('vat'+"=" +total)