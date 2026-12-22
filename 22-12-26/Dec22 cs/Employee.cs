////////class Employee
////////{
////////    public int Id;
////////    public string Name;
////////    public string Department;
////////    public decimal Salary;


////////    public Employee() {


////////    }
////////    public Employee(int id, string name,
////////        string department, decimal salary)
////////    {
////////        Id = id;
////////        Name = name;
////////        Department = department;
////////        Salary = salary;

////////        Console.WriteLine("Constructor executed");
////////    }

////////    public void DisplayDetails()
////////    {
////////        Console.WriteLine($"ID: {Id}");
////////        Console.WriteLine($"Name: {Name}");
////////        Console.WriteLine($"Department: {Department}");
////////        Console.WriteLine($"Salary: {Salary}");
////////    }
////////}

//////class Employee
//////{
//////    private decimal salary;

//////    public decimal Salary
//////    {
//////        get
//////        {
//////            return salary;
//////        }
//////        set
//////        {
//////            if(value >= 0)
//////            {
//////                salary = value;
//////            }
//////            else
//////            {
//////                Console.WriteLine("Invalid salary");
//////            }
//////        }
//////    }
//////}

////class Library
////{
////    private int availableBooks = 50; // Read only

////    public int AvailableBooks
////    {
////        get
////        {
////            return availableBooks;
////        }
////    }

////    public void AddBooks(int quantity)
////    {
////        if (quantity > 0)
////        {
////            availableBooks += quantity;
////        }
////        else
////        {
////            Console.WriteLine("Invalid quantity");
////        }
////    }

////    public void BorrowBooks(int quantity)
////    {
////        if (quantity > 0 && quantity <= availableBooks)
////        {
////            availableBooks -= quantity;
////        }
////        else
////        {
////            Console.WriteLine("Invalid quantity or insufficient books");
////        }
////    }
////}

//using System;

//namespace Dec22_cs
//{
//    public class Employee
//    {
//        public int Id { get; set; }

//        public string Name { get; set; } = "";

//        public decimal Salary { get; set; }

//        public void DisplayDetails()
//        {
//            Console.WriteLine($"ID: {Id}");
//            Console.WriteLine($"Name: {Name}");
//            Console.WriteLine($"Salary: {Salary}");
//        }
//    }
//}



//public class Employee
//{
//    public string Name { get; set; }

//    public Employee(string name)
//    {
//        Name = name;
//        Console.WriteLine("Employee constructor " + Name);
//    }
//}
//class Employee
//{
//    public virtual void Work()
//    {
//        Console.WriteLine("Employee is working");
//    }
//}

//class Developer : Employee
//{
//    public override void Work()
//    {
//        Console.WriteLine("Developer is writing code");
//    }
//}

//class Manager : Employee
//{
//    public override void Work()
//    {
//        Console.WriteLine("Manager is managing the team");
//    }
//}

//class Tester : Employee
//{
//    public override void Work()
//    {
//        Console.WriteLine("Tester is testing the application");
//    }
//}

//abstract class Report
//{
//    public string Title { get; set; } = "";

//    public abstract void Generate();

//    public void DisplayTitle()
//    {
//        Console.WriteLine($"Report: {Title}");
//    }
//}

//class PdfReport : Report // Take the data and generate pdf
//{
//    public override void Generate()
//    {
//        Console.WriteLine("Generating PDF report");
//    }
//}

//class ExcelReport : Report // // Take the data and generate Excel
//{
//    public override void Generate()
//    {
//        Console.WriteLine("Generating Excel report");
//    }
//}


//class CsvReport : Report // Take the data and generate Csv
//{
//    public override void Generate()
//    {
//        Console.WriteLine("Generating CSV report");
//    }
//}





// class with Payment method -- abstract class

// GPAY class -- Payment method

// Phonepe class -- Payment method

// Amazonpay class -- Payment method

// UI -- radio buttons -- phonepe -- dynamically -- 



//interface INotification
//{
//    void Send(string message); // gmaps(lat,long)
//}

//class EmailNotification : INotification
//{
//    public void Send(string message)
//    {
//        Console.WriteLine($"Email sent: {message}");
//    }
//}

//class SmsNotification : INotification
//{
//    public void Send(string message)
//    {
//        Console.WriteLine($"SMS sent: {message}");
//    }
//}

//class WhatsAppNotification : INotification
//{
//    public void Send(string message)
//    {
//        Console.WriteLine($"WhatsApp sent: {message}");
//    }
//}

//class Employee
//{
//    public int Id { get; set; }

//    public string Name { get; set; } = "";
//}
//class Engine
//{
//    public void Start()
//    {
//        Console.WriteLine("Engine started");
//    }

//    public void Stop()
//    {
//        Console.WriteLine("Engine stopped");
//    }
//}

//class Car
//{
//    private Engine engine = new Engine();

//    public void StartCar()
//    {
//        engine.Start();
//        Console.WriteLine("Car started");
//    }

//    public void StopCar()
//    {
//        engine.Stop();
//        Console.WriteLine("Car stopped");
//    }
//}
//class Employee // Breaking SRP
//{
//    public void CalculateSalary()
//    {
//        Console.WriteLine("Calculating salary");
//    }

//    public void SaveToDatabase()
//    {
//        Console.WriteLine("Saving employee to database");
//    }

//    public void SendEmail()
//    {
//        Console.WriteLine("Sending email");
//    }
//}

//class ReportService
//{
//    public void Generate(string reportType)
//    {
//        if (reportType == "PDF")
//        {
//            Console.WriteLine("Generating PDF report");
//        }
//        else if (reportType == "Excel")
//        {
//            Console.WriteLine("Generating Excel report");
//        }
//        // for adding new functionality you change the code -- breaks the OCP
//        else if (reportType == "CSV")
//        {
//            Console.WriteLine("Generating CSV report");
//        }
//    }
//}
interface IReport
{
    void Generate();
}

class PdfReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating PDF report");
    }
}

class ExcelReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating Excel report");
    }
}

class CsvReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating CSV report");
    }
}