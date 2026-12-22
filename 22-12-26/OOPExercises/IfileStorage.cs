public interface IFileStorage
{
    void Save(string fileName);

    void Delete(string fileName);
}