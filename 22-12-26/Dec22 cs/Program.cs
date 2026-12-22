////////////////class Program
////////////////{
////////////////    static void Main(string[] args)
////////////////    {
////////////////        Employee emp1 = new Employee(101, "Alice", "IT", 50000);
////////////////        emp1.DisplayDetails();

////////////////        Employee emp2 = new Employee(102, "Bob", "HR", 45000);
////////////////        emp2.DisplayDetails();
////////////////    }
////////////////}

//////////////class Program
//////////////{
//////////////    public static void Main(string[] args)
//////////////    {
//////////////        Employee emp1 = new Employee();
//////////////        emp1.Salary = 50000;
//////////////        Console.WriteLine(emp1.Salary);

//////////////        emp1.Salary = -20000;
//////////////        Console.WriteLine(emp1.Salary);
//////////////    }
//////////////}


//////////class Program
//////////{
//////////    public static void Main(string[] args)
//////////    {
//////////        Library library = new Library();

//////////        Console.WriteLine(library.AvailableBooks);

//////////        library.AddBooks(10);

//////////        Console.WriteLine(library.AvailableBooks);

//////////        library.BorrowBooks(20);

//////////        Console.WriteLine(library.AvailableBooks);

//////////        library.BorrowBooks(100);

//////////        Console.WriteLine(library.AvailableBooks);
//////////    }
//////////}


////////using System;
////////using Dec22_cs;

////////class Program
////////{
////////    public static void Main(string[] args)
////////    {
////////        Developer dev = new Developer();

////////        dev.Id = 101;
////////        dev.Name = "Rahul";
////////        dev.Salary = 60000;
////////        dev.ProgrammingLanguage = "C#";

////////        dev.DisplayDetails();
////////        dev.WriteCode();

////////        Console.WriteLine();

////////        Manager mgr = new Manager();

////////        mgr.Id = 102;
////////        mgr.Name = "Priya";
////////        mgr.Salary = 90000;
////////        mgr.TeamSize = 10;

////////        mgr.DisplayDetails();
////////        mgr.ManageTeam();
////////    }
////////}


//////public class Program
//////{
//////    public static void Main(string[] args)
//////    {
//////        Developer dev = new Developer("Rahul");

//////        Console.WriteLine(dev.Name);
//////    }
//////}

////using Dec22_cs;

////class Program
////{
////    public static void Main(string[] args)
////    {
////        Calculator calc = new Calculator();

////        Console.WriteLine(calc.Add(10, 20)); // Compile time -- Static Polymorphism
////        Console.WriteLine(calc.Add(10, 20, 30));
////        Console.WriteLine(calc.Add(10.5, 20.5));
////    }
////}

////class Program
////{
////    public static void Main(string[] args)
////    {
////        Calculator calc = new Calculator();

////        // Add
////        Console.WriteLine(calc.Add(10, 20));
////        Console.WriteLine(calc.Add(10, 20, 30));
////        Console.WriteLine(calc.Add(10.5, 20.5));

////        // Subtract
////        Console.WriteLine(calc.Subtract(20, 10));
////        Console.WriteLine(calc.Subtract(50, 20, 10));
////        Console.WriteLine(calc.Subtract(20.5, 10.2));

////        // Multiply
////        Console.WriteLine(calc.Multiply(10, 20));
////        Console.WriteLine(calc.Multiply(2, 3, 4));
////        Console.WriteLine(calc.Multiply(2.5, 4.0));
////    }
////}

////class Program
////{
////    public static void Main(string[] args)
////    {
////        Employee emp1 = new Developer();
////        Employee emp2 = new Manager();
////        Employee emp3 = new Tester();

////        emp1.Work();
////        emp2.Work();
////        emp3.Work();
////    }
////}

////class Program
////{
////    public static void Main(string[] args)
////    {
////        Report report1 = new PdfReport();
////        report1.Title = "Employee Report";

////        report1.DisplayTitle();
////        report1.Generate();

////        Report report2 = new ExcelReport();
////        report2.Title = "Attendance Report";

////        report2.DisplayTitle();
////        report2.Generate();

////        Report report3 = new CsvReport();
////        report3.Title = "Inventory Report";

////        report3.DisplayTitle();
////        report3.Generate();
////    }
////}


////class Program
////{
////    public static void Main(string[] args)
////    {
////        INotification notification;

////        notification = new EmailNotification();
////        notification.Send("Welcome to the application");

////        notification = new SmsNotification();
////        notification.Send("Welcome to the application");

////        notification = new WhatsAppNotification();
////        notification.Send("Welcome to the application");
////    }
////}

////class Program
////{
////    public static void Main(string[] args)
////    {
////        Employee emp1 = new Employee
////        {
////            Id = 101,
////            Name = "Rahul"
////        };

////        Employee emp2 = new Employee
////        {
////            Id = 101,
////            Name = "Rahul"
////        };

////        Console.WriteLine(emp1 == emp2); // False - Reference
////    }
//////}

////class Program
////{
////    public static void Main(string[] args)
////    {
////        Car car = new Car();

////        car.StartCar();

////        car.StopCar();
////    }
////}
////class Program
////{
////    public static void Main(string[] args)
////    {
////        Employee emp = new Employee();

////        emp.CalculateSalary();
////        emp.SaveToDatabase();
////        emp.SendEmail();
////    }
////}
////class Program
////{
////    public static void Main(string[] args)
////    {
////        ReportService service = new ReportService();

////        service.Generate("PDF");
////        service.Generate("Excel");
////        service.Generate("CSV");
////    }
////}
//class Program
//{
//    public static void Main(string[] args)
//    {
//        IReport report1 = new PdfReport();
//        report1.Generate();

//        IReport report2 = new ExcelReport();
//        report2.Generate();

//        IReport report3 = new CsvReport();
//        report3.Generate();
//    }
//}

using ConsoleApp1;

class Program
{
    public static void Main(string[] args)
    {
        ReportService service = new ReportService();

        service.GenerateReport(new PdfReport());

        service.GenerateReport(new ExcelReport());

        // New
        service.GenerateReport(new CsvReport());
    }
}