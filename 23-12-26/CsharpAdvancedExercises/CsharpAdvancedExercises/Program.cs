//Exercise1 - LINQ

//using System;
//using System.Collections.Generic;
//using System.Linq;

//class Program
//{
//    static void Main()
//    {
//        List<Product> products = new List<Product>()
//        {
//            new Product { Id = 101, Name = "Laptop", Category = "Electronics", Price = 55000, Quantity = 10 },
//            new Product { Id = 102, Name = "Mouse", Category = "Accessories", Price = 800, Quantity = 20 },
//            new Product { Id = 103, Name = "Keyboard", Category = "Accessories", Price = 1500, Quantity = 15 },
//            new Product { Id = 104, Name = "Monitor", Category = "Electronics", Price = 12000, Quantity = 5 },
//            new Product { Id = 105, Name = "Webcam", Category = "Accessories", Price = 3000, Quantity = 3 },
//            new Product { Id = 106, Name = "Tablet", Category = "Electronics", Price = 25000, Quantity = 8 }
//        };

//        // Task 1: Display products priced above 5000
//        var result = products.Where(p => p.Price > 5000);

//        Console.WriteLine("Products priced above 5000:");

//        foreach (var p in result)
//        {
//            Console.WriteLine($"{p.Name} - {p.Price}");
//        }

//        // Task 2: Display only product names
//        var names = products.Select(p => p.Name);

//        Console.WriteLine("\nProduct Names:");

//        foreach (var name in names)
//        {
//            Console.WriteLine(name);
//        }

//        // Task 3: Sort products by price in descending order
//        var sortedProducts = products.OrderByDescending(p => p.Price);

//        Console.WriteLine("\nProducts in Descending Order:");

//        foreach (var p in sortedProducts)
//        {
//            Console.WriteLine($"{p.Name} - {p.Price}");
//        }

//        // Task 4: Display the three most expensive products
//        var topThree = products.OrderByDescending(p => p.Price).Take(3);

//        Console.WriteLine("\nTop 3 Expensive Products:");

//        foreach (var p in topThree)
//        {
//            Console.WriteLine($"{p.Name} - {p.Price}");
//        }

//        // Task 5: Group products by category
//        var groupedProducts = products.GroupBy(p => p.Category);

//        Console.WriteLine("\nProducts Grouped by Category:");

//        foreach (var group in groupedProducts)
//        {
//            Console.WriteLine($"Category: {group.Key}");

//            foreach (var p in group)
//            {
//                Console.WriteLine(p.Name);
//            }
//        }

//        // Task 6: Calculate the average product price
//        var averagePrice = products.Average(p => p.Price);

//        Console.WriteLine($"\nAverage Product Price: {averagePrice:F2}");

//        // Task 7: Calculate total inventory value
//        var totalValue = products.Sum(p => p.Price * p.Quantity);

//        Console.WriteLine($"\nTotal Inventory Value: {totalValue}");

//        // Task 8: Display products with quantity below 5
//        var lowStock = products.Where(p => p.Quantity < 5);

//        Console.WriteLine("\nProducts with Quantity Below 5:");

//        foreach (var p in lowStock)
//        {
//            Console.WriteLine($"{p.Name} - Quantity: {p.Quantity}");
//        }
//    }
//}

////Exercise2 - Delegates
//using System;

//class Program
//{
//    // Create a delegate
//    delegate decimal DeliveryCharge(double distance);

//    // Standard delivery
//    static decimal Standard(double distance)
//    {
//        return (decimal)distance * 10;
//    }

//    // Express delivery
//    static decimal Express(double distance)
//    {
//        return (decimal)distance * 20;
//    }

//    // Premium delivery
//    static decimal Premium(double distance)
//    {
//        return (decimal)distance * 30;
//    }

//    // Calculate delivery charge
//    static decimal CalculateDelivery(double distance, DeliveryCharge charge)
//    {
//        return charge(distance);
//    }

//    static void Main()
//    {
//        double distance = 25;

//        // Task 1 and 2: Using delegates
//        DeliveryCharge standard = Standard;
//        DeliveryCharge express = Express;
//        DeliveryCharge premium = Premium;

//        Console.WriteLine("Delivery Charges using Delegates:");

//        Console.WriteLine($"Standard: Rs. {CalculateDelivery(distance, standard)}");

//        Console.WriteLine($"Express: Rs. {CalculateDelivery(distance, express)}");

//        Console.WriteLine($"Premium: Rs. {CalculateDelivery(distance, premium)}");

//        // Task 3: Using Lambda Expressions
//        DeliveryCharge standardLambda = d => (decimal)d * 10;

//        DeliveryCharge expressLambda = d => (decimal)d * 20;

//        DeliveryCharge premiumLambda = d => (decimal)d * 30;

//        // Task 4: Display delivery type and charge
//        Console.WriteLine("\nDelivery Charges using Lambda Expressions:");

//        Console.WriteLine($"Standard: Rs. {CalculateDelivery(distance, standardLambda)}");

//        Console.WriteLine($"Express: Rs. {CalculateDelivery(distance, expressLambda)}");

//        Console.WriteLine($"Premium: Rs. {CalculateDelivery(distance, premiumLambda)}");
//    }
//}

//Exercise3 - Events
//using System;

//class Program
//{
//    // Subscriber 1
//    static void SendAlert(int temperature)
//    {
//        Console.WriteLine($"ALERT! Temperature exceeded: {temperature}°C");
//    }

//    // Subscriber 2
//    static void LogTemperature(int temperature)
//    {
//        Console.WriteLine($"Logged Temperature: {temperature}°C");
//    }

//    static void Main()
//    {
//        TemperatureSensor sensor = new TemperatureSensor();

//        // Subscribe both methods
//        sensor.TemperatureExceeded += SendAlert;
//        sensor.TemperatureExceeded += LogTemperature;

//        // Test temperatures
//        sensor.UpdateTemperature(30);
//        sensor.UpdateTemperature(38);
//        sensor.UpdateTemperature(42);
//        sensor.UpdateTemperature(45);

//        // Unsubscribe SendAlert
//        sensor.TemperatureExceeded -= SendAlert;

//        // Test after unsubscribing
//        sensor.UpdateTemperature(50);
//    }
//}

//Exercise4 - LINQ Joins
//using System;
//using System.Collections.Generic;
//using System.Linq;

//class Program
//{
//    static void Main()
//    {
//        List<Student> students = new List<Student>()
//        {
//            new Student { StudentId = 101, Name = "Rahul", CourseId = 1 },
//            new Student { StudentId = 102, Name = "Priya", CourseId = 2 },
//            new Student { StudentId = 103, Name = "Amit", CourseId = 1 },
//            new Student { StudentId = 104, Name = "Sneha", CourseId = 3 },
//            new Student { StudentId = 105, Name = "Kiran", CourseId = 5 }
//        };

//        List<Course> courses = new List<Course>()
//        {
//            new Course { CourseId = 1, CourseName = "C#" },
//            new Course { CourseId = 2, CourseName = "Angular" },
//            new Course { CourseId = 3, CourseName = "SQL" },
//            new Course { CourseId = 4, CourseName = "Python" }
//        };

//        // Task 1: Inner Join
//        var innerJoin = from s in students
//                        join c in courses
//                        on s.CourseId equals c.CourseId
//                        select new
//                        {
//                            s.Name,
//                            c.CourseName
//                        };

//        Console.WriteLine("Inner Join:");

//        foreach (var item in innerJoin)
//        {
//            Console.WriteLine($"{item.Name} - {item.CourseName}");
//        }

//        // Task 2 and 3: Left Join and Not Assigned
//        var leftJoin = from s in students
//                       join c in courses
//                       on s.CourseId equals c.CourseId into sc
//                       from c in sc.DefaultIfEmpty()
//                       select new
//                       {
//                           s.Name,
//                           CourseName = c?.CourseName ?? "Not Assigned"
//                       };

//        Console.WriteLine("\nLeft Join:");

//        foreach (var item in leftJoin)
//        {
//            Console.WriteLine($"{item.Name} - {item.CourseName}");
//        }

//        // Task 4: Group students by CourseId
//        var groupedStudents = students.GroupBy(s => s.CourseId);

//        Console.WriteLine("\nStudent Count by CourseId:");

//        foreach (var group in groupedStudents)
//        {
//            Console.WriteLine($"CourseId: {group.Key}, Count: {group.Count()}");
//        }
//    }
//}

//Exercise5 - String Extensions
//using System;

//class Program
//{
//    static void Main()
//    {
//        string text = "Welcome to C Sharp";
//        string word = "madam";

//        // Task 1: Count words
//        Console.WriteLine($"Word Count: {text.WordCount()}");

//        // Task 2: Reverse text
//        Console.WriteLine($"Reversed Text: {text.ReverseText()}");

//        // Task 3: Check palindrome
//        Console.WriteLine($"Is Palindrome: {word.IsPalindrome()}");

//        // Task 4: Remove spaces
//        Console.WriteLine($"Without Spaces: {text.RemoveSpaces()}");
//    }
//}

//Exercise6 - Pattern Matching
//using System;
//using System.Collections.Generic;

//class Program
//{
//    static void Main()
//    {
//        List<SupportTicket> tickets = new List<SupportTicket>()
//        {
//            new SupportTicket
//            {
//                TicketId = 101,
//                Description = "System Crash",
//                Priority = 1,
//                Status = "Open"
//            },

//            new SupportTicket
//            {
//                TicketId = 102,
//                Description = "Login Issue",
//                Priority = 2,
//                Status = "Closed"
//            },

//            new SupportTicket
//            {
//                TicketId = 103,
//                Description = "Slow Performance",
//                Priority = 3,
//                Status = "Open"
//            },

//            new SupportTicket
//            {
//                TicketId = 104,
//                Description = "UI Alignment",
//                Priority = 4,
//                Status = "Closed"
//            },

//            new SupportTicket
//            {
//                TicketId = 105,
//                Description = "Database Error",
//                Priority = 1,
//                Status = "Open"
//            }
//        };

//        // Task 1 and 4: Classify and display every ticket

//        Console.WriteLine("Ticket Classification:");

//        foreach (var ticket in tickets)
//        {
//            string classification = ticket.Priority switch
//            {
//                1 => "Critical",
//                2 => "High",
//                3 => "Medium",
//                4 => "Low",
//                _ => "Invalid"
//            };

//            Console.WriteLine($"Ticket ID: {ticket.TicketId}");
//            Console.WriteLine($"Description: {ticket.Description}");
//            Console.WriteLine($"Priority: {ticket.Priority}");
//            Console.WriteLine($"Status: {ticket.Status}");
//            Console.WriteLine($"Classification: {classification}");
//            Console.WriteLine();
//        }

//        // Task 2: Property Pattern Matching

//        Console.WriteLine("Critical Open Tickets:");

//        foreach (var ticket in tickets)
//        {
//            if (ticket is { Priority: 1, Status: "Open" })
//            {
//                Console.WriteLine(
//                    $"{ticket.TicketId} - {ticket.Description}");
//            }
//        }

//        // Task 3: Null Pattern Matching

//        SupportTicket? missingTicket = null;

//        Console.WriteLine("\nNull Pattern Matching:");

//        if (missingTicket is null)
//        {
//            Console.WriteLine("Ticket not found.");
//        }
//        else
//        {
//            Console.WriteLine("Ticket exists.");
//        }
//    }
//}

//Exercise7 -- ExceptionHandling
using System;

class Program
{
    static void Main()
    {
        product1 product = new product1();

        try
        {
            Console.WriteLine($"Available Stock: {product.Stock}");

            Console.Write("Enter quantity to purchase: ");

            string input = Console.ReadLine() ?? "";

            // Convert input into integer
            int quantity = int.Parse(input);

            // Task 2: Handle zero or negative quantity
            if (quantity <= 0)
            {
                throw new ArgumentException(
                    "Quantity must be greater than zero.");
            }

            // Task 4: Check available stock
            if (quantity > product.Stock)
            {
                throw new InsufficientStockException(
                    "Insufficient stock available.");
            }

            // Task 5: Reduce stock
            product.Stock -= quantity;

            Console.WriteLine("Order placed successfully!");

            Console.WriteLine($"Remaining Stock: {product.Stock}");
        }

        // Task 1: Handle invalid numeric input
        catch (FormatException)
        {
            Console.WriteLine("Invalid input! Enter a valid integer.");
        }

        // Handle negative or zero quantity
        catch (ArgumentException ex)
        {
            Console.WriteLine(ex.Message);
        }

        // Handle custom exception
        catch (InsufficientStockException ex)
        {
            Console.WriteLine(ex.Message);
        }

        // Task 6: Finally block
        finally
        {
            Console.WriteLine("Order processing completed");
        }
    }
}