//using System;
//using System.Collections.Generic;

//class Exercise2
//{
//    static void Main()
//    {
//        Dictionary<string, int> products =
//            new Dictionary<string, int>()
//        {
//            { "Laptop", 55000 },
//            { "Mouse", 800 },
//            { "Keyboard", 1500 },
//            { "Monitor", 12000 },
//            { "Headphones", 2500 }
//        };

//        // 1. Add Webcam
//        products.Add("Webcam", 3000);

//        // 2. Update Laptop price
//        products["Laptop"] = 52000;

//        // 3. Remove Mouse
//        products.Remove("Mouse");

//        // 4. Display Monitor price
//        Console.WriteLine("Monitor Price: "
//            + products["Monitor"]);

//        // 5. Check whether Printer exists
//        Console.WriteLine("Printer Exists: "
//            + products.ContainsKey("Printer"));

//        // 6. Attempt to add another Keyboard
//        bool result = products.TryAdd("Keyboard", 2000);

//        Console.WriteLine("Keyboard Added: " + result);

//        // 7. Retrieve Printer price
//        if (products.TryGetValue("Printer", out int price))
//        {
//            Console.WriteLine("Printer Price: " + price);
//        }
//        else
//        {
//            Console.WriteLine("Printer not found");
//        }

//        // 8. Display all products and prices
//        Console.WriteLine("\nProducts and Prices:");

//        foreach (KeyValuePair<string, int> product in products)
//        {
//            Console.WriteLine(product.Key + ": " + product.Value);
//        }

//        // 9. Display total product count
//        Console.WriteLine("\nTotal Products: " + products.Count);
//    }
//}