//////class Program
//////{
//////    static void Main()
//////    {
//////        Patient p1 = new Patient(101, "Rahul", 25, 5, 2000);
//////        Patient p2 = new Patient(102, "Priya", 30, 3, 1500);
//////        Patient p3 = new Patient(103, "Arjun", 45, 7, 3000);
//////        p1.Age = 150;
//////        p1.DisplayDetails();
//////        p2.DisplayDetails();
//////        p3.DisplayDetails();
//////    }
//////}

//////class Program
//////{
//////    static void Main()
//////    {
//////        Inventory item = new Inventory(101, "Laptop");

//////        item.AddStock(50);
//////        item.RemoveStock(10);

//////        // Invalid operations
//////        item.AddStock(-5);
//////        item.RemoveStock(100);
//////        item.RemoveStock(0);

//////        Console.WriteLine();
//////        item.DisplayStock();
//////    }
//////}

////class Program
////{
////    static void Main()
////    {
////        Vehicle[] vehicles = new Vehicle[]
////        {
////            new Car("TS101", "Tata", "Nexon", 4),
////            new Bike("TS102", "Honda", "Activa", 125),
////            new Bus("TS103", "Volvo", "Multi Axle", 50)
////        };

////        foreach (Vehicle v in vehicles)
////        {
////            Console.WriteLine($"Vehicle Number: {v.VehicleNumber}");
////            Console.WriteLine($"Brand: {v.Brand}");
////            Console.WriteLine($"Model: {v.Model}");

////            v.Start();

////            Console.WriteLine();
////        }
////    }
////}

//class Program
//{
//    static void Main()
//    {
//        Shape[] shapes = new Shape[]
//        {
//            new Rectangle(10, 5),
//            new Circle(7),
//            new Square(4)
//        };
//        Shape s1 = new Shape();

//        foreach (Shape s in shapes)
//        {
//            Console.WriteLine($"Shape: {s.GetType().Name}");
//            Console.WriteLine($"Area: {s.CalculateArea():F2}");
//            Console.WriteLine($"Perimeter: {s.CalculatePerimeter():F2}");
//            Console.WriteLine();
//        }
//    }
//}

//class Program
//{
//    static void Main()
//    {
//        IFileStorage local = new LocalFileStorage();
//        IFileStorage azure = new AzureFileStorage();
//        IFileStorage aws = new AwsFileStorage();

//        FileManager manager = new FileManager();

//        // Upload single file
//        manager.Upload(local, "Document.pdf");

//        // Upload multiple files
//        string[] files = { "Image.png", "Report.pdf" };

//        manager.Upload(azure, files);

//        manager.Upload(aws, "Resume.pdf");

//        // Delete files
//        local.Delete("Document.pdf");
//        azure.Delete("Image.png");
//        aws.Delete("Resume.pdf");
//    }
//}

