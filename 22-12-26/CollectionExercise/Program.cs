//using System;
//using System.Collections.Generic;

//class Program
//{
//    static void Main()
//    {
//        List<string> students = new List<string>()
//        {
//            "Rahul", "Priya", "Arjun", "Sneha", "Kiran"
//        };
//        students.Add("Ravi");
//        students.Add("Pooja");
//        students.Insert(2, "Vikram");
//        students.Remove("Arjun");
//        int index = students.IndexOf("Priya");
//        students[index] = "Anjali";

//        if (students.Contains("Sneha"))
//        {
//            Console.WriteLine("Sneha exists in the list");
//        }
//        else
//        {
//            Console.WriteLine("Sneha does not exist");
//        }

//        students.Sort();


//        Console.WriteLine("\nStudent Names:");

//        foreach (string student in students)
//        {
//            Console.WriteLine(student);
//        }

//        Console.WriteLine("Total Students: " + students.Count);
//    }
//}