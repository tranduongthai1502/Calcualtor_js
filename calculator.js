const hienthi = document.querySelector('input[name="display"]');
const giatrinut = document.querySelectorAll('input[type="button"]');

giatrinut.forEach(nutbam => {
    nutbam.addEventListener('click',()=>{
        let giatri = nutbam.value;
        if(giatri === 'AC'){
            hienthi.value = "";
        } else if( giatri === 'DE'){
            hienthi.value= hienthi.value.slice(0,-1)
        } else if( giatri === '='){
           try{
             hienthi.value = eval(hienthi.value);
           }
           catch(e){
                hienthi.value="Error";
           }
        }else{
            hienthi.value += giatri;
        }
    });
});