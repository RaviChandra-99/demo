const questions=[
    {
        'que':'which of the following is markup language ?',
        'a':'HTML',
        'b':'CSS',
        'c':'Javascript',
        'd':'PHP',
        'correct':'a'

    },
    {
        'que':'In which year java is introduced ?',
        'a':'1996',
        'b':'1995',
        'c':'1997',
        'd':'2001',
        'correct':'b'

    },
    {
        'que':'which is not the front- end technology ?',
        'a':'java',
        'b':'HTML',
        'c':'Javascript',
        'd':'PHP',
        'correct':'a'

    },
    {
        'que':'what is first name of java ?',
        'a':'oka',
        'b':'OAk',
        'c':'Javascript',
        'd':'JAVA',
        'correct':'b'

    }]

    let index=0;
    let total=questions.length;
    let right=0,wrong=0;

    const quest=document.getElementById("quebox");
    const optionn=document.querySelectorAll('.option');

    const loadques= () => {
        if(index===total){
            return endquiz();
        }
         reset();
        const daata = questions[index];
        quest.innerText=`${index+1}) ${daata.que}`;

        optionn[0].nextElementSibling.innerText=daata.a;
        optionn[1].nextElementSibling.innerText=daata.b;
        optionn[2].nextElementSibling.innerText=daata.c;
        optionn[3].nextElementSibling.innerText=daata.d;
    }

    const submitquiz=()=>{
        const data=questions[index];
         const ans=getans();
        if(ans==data.correct){
        right++
        }else{
            wrong++;
        }
        index++;
        loadques();
    }

    const getans=()=>{
        let anss;
        optionn.forEach((input)=>{
         if(input.checked){
           anss=input.value;
         }
        });
        return anss;
    }
    const reset=()=>{
        optionn.forEach((input)=>{
              input.checked=false;
           });
    }
    const endquiz=()=>{
        document.getElementById("box").innerHTML = 
   
        `
        <div style="text-align : center justify content : center ">
        <h3>Thank you for your response </h3>
        <h2>${right} / ${total} are correct </h2>
        
        `
      
    }
    loadques();