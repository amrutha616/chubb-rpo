using System;
using System.Linq;

public static class StringExtensions
{
    // Task 1: Count words
    public static int WordCount(this string text)
    {
        return text.Split(' ',
            StringSplitOptions.RemoveEmptyEntries).Length;
    }

    // Task 2: Reverse a string
    public static string ReverseText(this string text)
    {
        return new string(text.Reverse().ToArray());
    }

    // Task 3: Check palindrome
    public static bool IsPalindrome(this string text)
    {
        return text.Equals(text.ReverseText(),
            StringComparison.OrdinalIgnoreCase);
    }

    // Task 4: Remove spaces
    public static string RemoveSpaces(this string text)
    {
        return text.Replace(" ", "");
    }
}