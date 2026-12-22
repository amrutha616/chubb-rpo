//using System;
//using ConsoleApp1;

//public class Program
//{
//    public static void Main()
//    {
//        Calculator cal = new Calculator();

//        int a = 20;
//        int b = 5;

//        Console.WriteLine("Addition: " + cal.Add(a, b));
//        Console.WriteLine("Subtraction: " + cal.Sub(a, b));
//        Console.WriteLine("Multiplication: " + cal.Mul(a, b));
//        Console.WriteLine("Division: " + cal.Div(a, b));
//    }
//}

using System;
using ConsoleApp1;

public class Program
{
    public static void Main()
    {
        // First Student Object
        Student s1 = new Student();

        s1.StudentId = 101;
        s1.Name = "Amrutha";
        s1.Marks1 = 85;
        s1.Marks2 = 90;
        s1.Marks3 = 95;

        // Second Student Object
        Student s2 = new Student();

        s2.StudentId = 102;
        s2.Name = "Rahul";
        s2.Marks1 = 75;
        s2.Marks2 = 80;
        s2.Marks3 = 85;

        // Display student details
        s1.DisplayDetails();
        s2.DisplayDetails();
    }
}
