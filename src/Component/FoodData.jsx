const foodData =
    [
        { "id": 9, "foodName": "Margherita Pizza", "foodType": "Veg", "foodCategory": "Pizza", "foodImage": "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3", "foodPrice": 250, "qty": 1 },
        { "id": 44, "foodName": "Egg Noodles", "foodType": "Non-Veg", "foodCategory": "Noodles", "foodImage": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/07/egg-fried-noodles-recipe.jpg", "foodPrice": 150, "qty": 1 },

        { "id": 47, "foodName": "Chilli Chicken Noodles", "foodType": "Non-Veg", "foodCategory": "Noodles", "foodImage": "https://i.ytimg.com/vi/VvnSDIWIPtw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC0AWDIi5lomcPnGUZ3zkDhi0D69w", "foodPrice": 180, "qty": 1 },
        { "id": 7, "foodName": "BBQ Chicken Burger", "foodType": "Non-Veg", "foodCategory": "Burger", "foodImage": "https://images.unsplash.com/photo-1600891964599-f61ba0e24092", "foodPrice": 190, "qty": 1 },
        { "id": 19, "foodName": "Chicken Soup", "foodType": "Non-Veg", "foodCategory": "Soup", "foodImage": "https://www.rachelcooks.com/wp-content/uploads/2025/09/Chicken-Farro-Soup-30web-square.jpg", "foodPrice": 120, "qty": 1 },

        { "id": 16, "foodName": "Cheese Burst Pizza", "foodType": "Veg", "foodCategory": "Pizza", "foodImage": "https://product-assets.faasos.io/eatsure/production/veg-cheese-burst-pizza.jpeg", "foodPrice": 330, "qty": 1 },
        { "id": 45, "foodName": "Garlic Noodles", "foodType": "Veg", "foodCategory": "Noodles", "foodImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmGpXJ4MJ_6xu8RDEha9CCUm_QRXXo09_mKg&s", "foodPrice": 155,"qty":1 },
        { "id": 46, "foodName": "Paneer Noodles", "foodType": "Veg", "foodCategory": "Noodles", "foodImage": "https://getdiety.com/cdn/shop/files/Getdiety__3of4_946b6c63-e9ca-4974-8ff7-27b44d9e7536.jpg?v=1695463442", "foodPrice": 165, "qty": 1 },

        { "id": 6, "foodName": "Spicy Mexican Burger", "foodType": "Veg", "foodCategory": "Burger", "foodImage": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90", "foodPrice": 160, "qty": 1 },
        { "id": 8, "foodName": "Aloo Tikki Burger", "foodType": "Veg", "foodCategory": "Burger", "foodImage": "https://images.unsplash.com/photo-1610614819513-58e34989848b", "foodPrice": 100, "qty": 1 },

        { "id": 11, "foodName": "Pepperoni Pizza", "foodType": "Non-Veg", "foodCategory": "Pizza", "foodImage": "https://restaurant.wpdevart.com/wp-content/uploads/2025/04/Pepperoni-Pizza.jpg", "foodPrice": 320, "qty": 1 },
        { "id": 12, "foodName": "Chicken Dominator Pizza", "foodType": "Non-Veg", "foodCategory": "Pizza", "foodImage": "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e", "foodPrice": 350, "qty": 1 },
        { "id": 10, "foodName": "Farmhouse Pizza", "foodType": "Veg", "foodCategory": "Pizza", "foodImage": "https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/f9701b4e9e6aae4febe5e52c9f5e36f9", "foodPrice": 300, "qty": 1 },
       
        { "id": 17, "foodName": "Tomato Soup", "foodType": "Veg", "foodCategory": "Soup", "foodImage": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d", "foodPrice": 90, "qty": 1 },
       
        { "id": 18, "foodName": "Sweet Corn Soup", "foodType": "Veg", "foodCategory": "Soup", "foodImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC2FeSWsl8T37Q9QVI0Q8m4AnB7ox6RwnQwg&s", "foodPrice": 100, "qty": 1 },
       
        { "id": 20, "foodName": "Hot and Sour Soup", "foodType": "Veg", "foodCategory": "Soup", "foodImage": "https://images.unsplash.com/photo-1603133872878-684f208fb84b", "foodPrice": 110, "qty": 1 },
        { "id": 21, "foodName": "Manchow Soup", "foodType": "Veg", "foodCategory": "Soup", "foodImage": "https://www.chefkunalkapur.com/wp-content/uploads/2021/03/Veg-Manchow-Soup-scaled.jpeg?v=1621618246", "foodPrice": 115, "qty": 1 },
        { "id": 22, "foodName": "Mushroom Soup", "foodType": "Veg", "foodCategory": "Soup", "foodImage": "https://www.whiskaffair.com/wp-content/uploads/2019/10/Russian-Dry-Mushroom-Soup-2-3.jpg", "foodPrice": 105, "qty": 1 },
        { "id": 23, "foodName": "Egg Drop Soup", "foodType": "Non-Veg", "foodCategory": "Soup", "foodImage": "https://images.unsplash.com/photo-1612874742237-6526221588e3", "foodPrice": 125, "qty": 1 },
        { "id": 1, "foodName": "Classic Veg Burger", "foodType": "Veg", "foodCategory": "Burger", "foodImage": "https://images.unsplash.com/photo-1550547660-d9450f859349", "foodPrice": 120, "qty": 1 },
        { "id": 2, "foodName": "Cheese Burger", "foodType": "Non-Veg", "foodCategory": "Burger", "foodImage": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", "foodPrice": 150, "qty": 1 },
        { "id": 43, "foodName": "Schezwan Noodles", "foodType": "Veg", "foodCategory": "Noodles", "foodImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgaNmROvD2CuRKf1aOhnegKlmqcg5ysguzGw&s", "foodPrice": 160, "qty": 1 },

        { "id": 24, "foodName": "Veg Clear Soup", "foodType": "Veg", "foodCategory": "Soup", "foodImage": "https://i0.wp.com/curryloves.com/wp-content/uploads/2024/04/vegsoup.jpg?fit=464%2C618&ssl=1", "foodPrice": 95, "qty": 1 },
       
        { "id": 25, "foodName": "Masala Dosa", "foodType": "Veg", "foodCategory": "Breakfast", "foodImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPRKGeMstIZbp32iyiVk8FtraGv4UhEoJ1fg&s", "foodPrice": 80, "qty": 1 },
        { "id": 26, "foodName": "Plain Dosa", "foodType": "Veg", "foodCategory": "Breakfast", "foodImage": "https://images.unsplash.com/photo-1630383249896-424e482df921", "foodPrice": 70, "qty": 1 },
        { "id": 38, "foodName": "Mushroom Pasta", "foodType": "Veg", "foodCategory": "Pasta", "foodImage": "https://images.unsplash.com/photo-1598866594230-a7c12756260f", "foodPrice": 210, "qty": 1 },
       
        { "id": 14, "foodName": "Paneer Tikka Pizza", "foodType": "Veg", "foodCategory": "Pizza", "foodImage": "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c", "foodPrice": 310, "qty": 1 },
        { "id": 15, "foodName": "BBQ Chicken Pizza", "foodType": "Non-Veg", "foodCategory": "Pizza", "foodImage": "https://images.unsplash.com/photo-1594007654729-407eedc4be65", "foodPrice": 340, "qty": 1 },

        { "id": 39, "foodName": "Chicken Pasta", "foodType": "Non-Veg", "foodCategory": "Pasta", "foodImage": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d", "foodPrice": 230, "qty": 1 },
        { "id": 40, "foodName": "Creamy Veg Pasta", "foodType": "Veg", "foodCategory": "Pasta", "foodImage": "https://img.freepik.com/free-photo/penne-pasta-cream-cheese_1339-3953.jpg?semt=ais_hybrid&w=740&q=80", "foodPrice": 195, "qty": 1 },
         
        { "id": 27, "foodName": "Idli Sambar", "foodType": "Veg", "foodCategory": "Breakfast", "foodImage": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc", "foodPrice": 60, "qty": 1 },
        { "id": 28, "foodName": "Poha", "foodType": "Veg", "foodCategory": "Breakfast", "foodImage": "https://www.shutterstock.com/image-photo/indian-breakfast-dish-poha-260nw-765020587.jpg", "foodPrice": 50, "qty": 1 },
        { "id": 3, "foodName": "Double Patty Burger", "foodType": "Non-Veg", "foodCategory": "Burger", "foodImage": "https://images.unsplash.com/photo-1606755962773-d324e0a13086", "foodPrice": 180, "qty": 1 },
        { "id": 4, "foodName": "Paneer Burger", "foodType": "Veg", "foodCategory": "Burger", "foodImage": "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5", "foodPrice": 140, "qty": 1 },
        { "id": 5, "foodName": "Chicken Crispy Burger", "foodType": "Non-Veg", "foodCategory": "Burger", "foodImage": "https://images.unsplash.com/photo-1550317138-10000687a72b", "foodPrice": 170, "qty": 1 },

        { "id": 29, "foodName": "Aloo Paratha", "foodType": "Veg", "foodCategory": "Breakfast", "foodImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOXKrx3EdM5OvjR61QxR_K_oKSoz-6LlHAkA&s", "foodPrice": 70, "qty": 1 },
        { "id": 30, "foodName": "Bread Omelette", "foodType": "Non-Veg", "foodCategory": "Breakfast", "foodImage": "https://images.unsplash.com/photo-1559620192-032c4bc4674e", "foodPrice": 90, "qty": 1 },
        { "id": 31, "foodName": "Upma", "foodType": "Veg", "foodCategory": "Breakfast", "foodImage": "https://img.etimg.com/thumb/msid-123582741,width-480,height-360,imgsize-1887861,resizemode-75/upma.jpg", "foodPrice": 55, "qty": 1 },
        { "id": 32, "foodName": "Chole Bhature", "foodType": "Veg", "foodCategory": "Breakfast", "foodImage": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Chole_Bhature_from_Nagpur.JPG", "foodPrice": 100, "qty": 1 },

        { "id": 33, "foodName": "White Sauce Pasta", "foodType": "Veg", "foodCategory": "Pasta", "foodImage": "https://images.unsplash.com/photo-1603133872878-684f208fb84b", "foodPrice": 180, "qty": 1 },
        { "id": 34, "foodName": "Red Sauce Pasta", "foodType": "Veg", "foodCategory": "Pasta", "foodImage": "https://recipesblob.oetker.in/assets/4783fdd6cb1b435daf84be42201037cb/1272x764/penne-arrabbiata.webp", "foodPrice": 170, "qty": 1 },
       
        { "id": 35, "foodName": "Chicken Alfredo Pasta", "foodType": "Non-Veg", "foodCategory": "Pasta", "foodImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNb-2E4TRtAxpHsCpXdaxHBSsHEdX_WO-tyQ&s", "foodPrice": 220, "qty": 1 },
        { "id": 36, "foodName": "Penne Pasta", "foodType": "Veg", "foodCategory": "Pasta", "foodImage": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601", "foodPrice": 190, "qty": 1 },
        { "id": 37, "foodName": "Cheese Pasta", "foodType": "Veg", "foodCategory": "Pasta", "foodImage": "https://images.unsplash.com/photo-1588013273468-315fd88ea34c", "foodPrice": 200,"qty":1 },
        { "id": 41, "foodName": "Veg Hakka Noodles", "foodType": "Veg", "foodCategory": "Noodles", "foodImage": "https://images.unsplash.com/photo-1585032226651-759b368d7246", "foodPrice": 140, "qty": 1 },
        { "id": 42, "foodName": "Chicken Hakka Noodles", "foodType": "Non-Veg", "foodCategory": "Noodles", "foodImage": "https://i.ytimg.com/vi/onQDExmN91s/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCdiWWvgp0chX38DrCH0ckngOF27g", "foodPrice": 170, "qty": 1 },

        { "id": 13, "foodName": "Veggie Delight Pizza", "foodType": "Veg", "foodCategory": "Pizza", "foodImage": "https://images.unsplash.com/photo-1513104890138-7c749659a591", "foodPrice": 280, "qty": 1 },
      
        { "id": 48, "foodName": "Mix Veg Noodles", "foodType": "Veg", "foodCategory": "Noodles", "foodImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8QmnRyLKIOqyKHyqsjGr8DPltNiWrYMDGlA&s", "foodPrice": 150,"qty":1 }
    ];

export default foodData;
    