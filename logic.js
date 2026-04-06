

code_display=document.getElementById("code_display")

function generate_code(){
    digits=[1,2,3,4]
    code=[]
    for(i=0;i<3;i++){
        id=Math.floor(Math.random()*digits.length),
        code.push(digits[id]),
        digits.splice(id,1)
    }
    return code
} 
function display_newcode(){
    code=generate_code()
    for(i=0;i<3;i++){
        document.getElementById(`digit${i+1}`).innerText=code[i]
    }
}
display_newcode()
