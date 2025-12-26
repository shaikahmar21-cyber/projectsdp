function displaydiet(){
    const name=document.getElementById("username").value;
   const age1=parseInt(document.getElementById("age").value);
   const weight1=parseInt(document.getElementById("weight").value);
   let displaydiet1=
   age1<15 && weight1>60?`diet to be followed is :
Breakfast
Oats + 1 fruit (banana/apple)
OR 2 boiled eggs + 1 multigrain toast
1 glass warm water with lemon
Mid-morning
Handful of nuts (almonds/walnuts)
OR 1 fruit
Lunch
1to2 chapatis (wheat/multigrain)
Dal + sabzi (vegetable)
1 small bowl curd
Optional: small salad
Evening snack
Green tea / black coffee
Roasted chana / sprouts / fruits
Dinner
Light dinner:
1 chapati + sabzi
OR vegetable soup + salad
OR grilled paneer/chicken
Before bed
Warm water / turmeric milk (optional)`:
  age1>15 && age1<50 && weight1>100?`the diet to be followed is:Breakfast

Veg option: Paneer bhurji + 2 chapatis
Non-veg: 3-egg omelette + veggies
1 bowl fruits
Mid-morning
Peanut butter + banana
OR Greek curd / curd + nuts
Lunch
Brown rice or 2 chapatis
Veg: Dal + paneer/tofu + veggies
Non-veg: Chicken breast / fish + veggies
Evening snack
Protein shake (optional)
Sprouts / boiled chana
OR boiled eggs
Dinner
Veg: Paneer/tofu curry + veggies
Non-veg: Chicken/fish + veggies
Light carbs (1 chapati / little rice)`:
                                "no diet";
    const searchdiet=`${name},${displaydiet1}`;
    const message1=document.getElementById("dietplan");
    message1.textContent=searchdiet;
     message1.style.animation="fadeSlide 0.8s ease forward";  
}
