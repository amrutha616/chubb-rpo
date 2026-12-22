public class AwsFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"{fileName} saved to AWS Storage");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"{fileName} deleted from AWS Storage");
    }
}