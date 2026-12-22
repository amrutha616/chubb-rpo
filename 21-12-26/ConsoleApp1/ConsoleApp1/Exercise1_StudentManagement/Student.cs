
using System;

namespace ConsoleApp1
{
	internal class Student
	{
		// Fields
		public int StudentId;
		public string Name;
		public int Marks1, Marks2, Marks3;

		// Calculate total marks
		public int CalculateTotal()
		{
			return Marks1 + Marks2 + Marks3;
		}

		// Calculate average marks
		public double CalculateAverage()
		{
			return CalculateTotal() / 3.0;
		}

		// Display student details
		public void DisplayDetails()
		{
			Console.WriteLine("Student ID: " + StudentId);
			Console.WriteLine("Name: " + Name);
			Console.WriteLine("Total: " + CalculateTotal());
			Console.WriteLine("Average: " + CalculateAverage());
			Console.WriteLine("----------------------");
		}
	}
}
