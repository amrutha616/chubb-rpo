//using System;
//using System.Collections.Generic;
//using System.Text;

//namespace Dec22_cs
//{
//    class Calculator
//    {
//        public int Add(int a, int b)
//        {
//            return a + b;
//        }

//        public int Add(int a, int b, int c)
//        {
//            return a + b + c;
//        }

//        public double Add(double a, double b)
//        {
//            return a + b;
//        }
//    }
//}

class Calculator
{
    // Add overloads
    public int Add(int a, int b)
    {
        return a + b;
    }

    public int Add(int a, int b, int c)
    {
        return a + b + c;
    }

    public double Add(double a, double b)
    {
        return a + b;
    }

    // Subtract overloads
    public int Subtract(int a, int b)
    {
        return a - b;
    }

    public int Subtract(int a, int b, int c)
    {
        return a - b - c;
    }

    public double Subtract(double a, double b)
    {
        return a - b;
    }

    // Multiply overloads
    public int Multiply(int a, int b)
    {
        return a * b;
    }

    public int Multiply(int a, int b, int c)
    {
        return a * b * c;
    }

    public double Multiply(double a, double b)
    {
        return a * b;
    }
}