class Program
{
    //Exercise1
    //static void AddProduct(List<Product> products, Product newProduct)
    //{
    //    foreach (Product p in products)
    //    {
    //        if (p.Id == newProduct.Id)
    //        {
    //            Console.WriteLine("Product ID already exists.");
    //            return;
    //        }
    //    }

    //    products.Add(newProduct);
    //    Console.WriteLine("Product added successfully.");
    //}

    //static void SearchProduct(List<Product> products, int id)
    //{
    //    foreach (Product p in products)
    //    {
    //        if (p.Id == id)
    //        {
    //            Console.WriteLine($"ID: {p.Id}");
    //            Console.WriteLine($"Name: {p.Name}");
    //            Console.WriteLine($"Price: {p.Price}");
    //            Console.WriteLine($"Quantity: {p.Quantity}");
    //            return;
    //        }
    //    }

    //    Console.WriteLine("Product not found.");
    //}

    //static void UpdateQuantity(List<Product> products, int id, int newQuantity)
    //{
    //    foreach (Product p in products)
    //    {
    //        if (p.Id == id)
    //        {
    //            p.Quantity = newQuantity;
    //            Console.WriteLine("Quantity updated successfully.");
    //            return;
    //        }
    //    }

    //    Console.WriteLine("Product not found.");
    //}

    //static void RemoveProduct(List<Product> products, int id)
    //{
    //    foreach (Product p in products)
    //    {
    //        if (p.Id == id)
    //        {
    //            products.Remove(p);
    //            Console.WriteLine("Product removed successfully.");
    //            return;
    //        }
    //    }

    //    Console.WriteLine("Product not found.");
    //}

    //static void DisplayLowQuantityProducts(List<Product> products)
    //{
    //    bool found = false;

    //    foreach (Product p in products)
    //    {
    //        if (p.Quantity < 5)
    //        {
    //            Console.WriteLine($"ID: {p.Id}, Name: {p.Name}, Quantity: {p.Quantity}");
    //            found = true;
    //        }
    //    }

    //    if (!found)
    //    {
    //        Console.WriteLine("No products with quantity below 5.");
    //    }
    //}

    //static void CalculateTotalValue(List<Product> products)
    //{
    //    decimal total = 0;

    //    foreach (Product p in products)
    //    {
    //        total += p.Price * p.Quantity;
    //    }

    //    Console.WriteLine($"Total Inventory Value: {total}");
    //}

    //static void DisplayMostExpensiveProduct(List<Product> products)
    //{
    //    if (products.Count == 0)
    //    {
    //        Console.WriteLine("Inventory is empty.");
    //        return;
    //    }

    //    Product expensive = products[0];

    //    foreach (Product p in products)
    //    {
    //        if (p.Price > expensive.Price)
    //        {
    //            expensive = p;
    //        }
    //    }

    //    Console.WriteLine($"ID: {expensive.Id}");
    //    Console.WriteLine($"Name: {expensive.Name}");
    //    Console.WriteLine($"Price: {expensive.Price}");
    //    Console.WriteLine($"Quantity: {expensive.Quantity}");
    //}


    /*Exercise 2 
    //static void AddDepartment(Dictionary<string, List<Employee>> departments,
    //string departmentName)
    //{
    //    if (departments.ContainsKey(departmentName))
    //    {
    //        Console.WriteLine("Department already exists.");
    //        return;
    //    }

    //    departments.Add(departmentName, new List<Employee>());
    //    Console.WriteLine("Department added successfully.");
    //}

    //static void AddEmployee(Dictionary<string, List<Employee>> departments,
    //string departmentName, Employee newEmployee)
    //{
    //    if (!departments.ContainsKey(departmentName))
    //    {
    //        Console.WriteLine("Department not found.");
    //        return;
    //    }

    //    foreach (List<Employee> employees in departments.Values)
    //    {
    //        foreach (Employee e in employees)
    //        {
    //            if (e.Id == newEmployee.Id)
    //            {
    //                Console.WriteLine("Employee ID already exists.");
    //                return;
    //            }
    //        }
    //    }

    //    departments[departmentName].Add(newEmployee);
    //    Console.WriteLine("Employee added successfully.");
    //}

    //static void SearchEmployee(Dictionary<string, List<Employee>> departments, int id)
    //{
    //    foreach (var dept in departments)
    //    {
    //        foreach (Employee e in dept.Value)
    //        {
    //            if (e.Id == id)
    //            {
    //                Console.WriteLine($"ID: {e.Id}");
    //                Console.WriteLine($"Name: {e.Name}");
    //                Console.WriteLine($"Designation: {e.Designation}");
    //                Console.WriteLine($"Department: {dept.Key}");
    //                return;
    //            }
    //        }
    //    }

    //    Console.WriteLine("Employee not found.");
    //}

    //static void TransferEmployee(Dictionary<string, List<Employee>> departments, int id)
    //{
    //    foreach (Employee e in departments["IT"])
    //    {
    //        if (e.Id == id)
    //        {
    //            departments["HR"].Add(e);
    //            departments["IT"].Remove(e);

    //            Console.WriteLine("Employee transferred successfully.");
    //            return;
    //        }
    //    }

    //    Console.WriteLine("Employee not found in IT.");
    //}

    //static void DisplayEmployeeCount(Dictionary<string, List<Employee>> departments)
    //{
    //    foreach (var dept in departments)
    //    {
    //        Console.WriteLine($"{dept.Key}: {dept.Value.Count} employees");
    //    }
    //}

    //static void HighestEmployeeCount(Dictionary<string, List<Employee>> departments)
    //{
    //    string maxDept = "";
    //    int maxCount = -1;

    //    foreach (var dept in departments)
    //    {
    //        if (dept.Value.Count > maxCount)
    //        {
    //            maxCount = dept.Value.Count;
    //            maxDept = dept.Key;
    //        }
    //    }

    //    if (maxCount == -1)
    //    {
    //        Console.WriteLine("No departments found.");
    //        return;
    //    }

    //    Console.WriteLine($"Department: {maxDept}");
    //    Console.WriteLine($"Employee Count: {maxCount}");
    //}

    //static void TotalEmployees(Dictionary<string, List<Employee>> departments)
    //{
    //    int total = 0;

    //    foreach (var dept in departments)
    //    {
    //        total += dept.Value.Count;
    //    }

    //    Console.WriteLine($"Total Employees: {total}");
    }*/

    /*Exercise3
    static void AddTicket(Queue<Ticket> pendingQueue,
                      int id, string description)
    {
        foreach (Ticket t in pendingQueue)
        {
            if (t.TicketId == id)
            {
                Console.WriteLine("Ticket ID already exists.");
                return;
            }
        }

        Ticket ticket = new Ticket(id, description, "Pending");

        pendingQueue.Enqueue(ticket);

        Console.WriteLine("Ticket added successfully.");
    } */
    //static void ProcessTicket(Queue<Ticket> pendingQueue)
    //{
    //    //if (pendingQueue.Count == 0)
    //    //{
    //    //    Console.WriteLine("No pending tickets.");
    //    //    return;
    //    //}

    //    //Ticket ticket = pendingQueue.Dequeue();

    //    //Console.WriteLine($"Processing Ticket ID: {ticket.TicketId}");
    //    //Console.WriteLine($"Description: {ticket.Description}");


    //}

    //static void ProcessTicket(Queue<Ticket> pendingQueue)
    //{
    //    if (pendingQueue.Count == 0)
    //    {
    //        Console.WriteLine("No pending tickets.");
    //        return;
    //    }

    //    Ticket ticket = pendingQueue.Dequeue();

    //    ticket.Status = "Resolved";

    //    Console.WriteLine($"Processing Ticket ID: {ticket.TicketId}");
    //    Console.WriteLine($"Description: {ticket.Description}");
    //    Console.WriteLine($"Status: {ticket.Status}");
    //}

    //static void ProcessTicket(Queue<Ticket> pendingQueue,
    //                      Stack<Ticket> resolvedStack)
    //{
    //    if (pendingQueue.Count == 0)
    //    {
    //        Console.WriteLine("No pending tickets.");
    //        return;
    //    }

    //    Ticket ticket = pendingQueue.Dequeue();

    //    ticket.Status = "Resolved";

    //    resolvedStack.Push(ticket);

    //    Console.WriteLine($"Processing Ticket ID: {ticket.TicketId}");
    //    Console.WriteLine($"Description: {ticket.Description}");
    //    Console.WriteLine($"Status: {ticket.Status}");
    //}
    //static void DisplayPendingTickets(Queue<Ticket> pendingQueue)
    //{
    //    if (pendingQueue.Count == 0)
    //    {
    //        Console.WriteLine("No pending tickets.");
    //        return;
    //    }

    //    Console.WriteLine("\n--- Pending Tickets ---");

    //    foreach (Ticket ticket in pendingQueue)
    //    {
    //        Console.WriteLine($"Ticket ID: {ticket.TicketId}");
    //        Console.WriteLine($"Description: {ticket.Description}");
    //        Console.WriteLine($"Status: {ticket.Status}");
    //        Console.WriteLine();
    //    }
    //}
    //static void ViewLatestResolved(Stack<Ticket> resolvedStack)
    //{
    //    if (resolvedStack.Count == 0)
    //    {
    //        Console.WriteLine("No resolved tickets.");
    //        return;
    //    }

    //    Ticket ticket = resolvedStack.Peek();

    //    Console.WriteLine("\n--- Latest Resolved Ticket ---");
    //    Console.WriteLine($"Ticket ID: {ticket.TicketId}");
    //    Console.WriteLine($"Description: {ticket.Description}");
    //    Console.WriteLine($"Status: {ticket.Status}");
    //}
    //static void ReopenTicket(Queue<Ticket> pendingQueue,
    //                     Stack<Ticket> resolvedStack)
    //{
    //    if (resolvedStack.Count == 0)
    //    {
    //        Console.WriteLine("No resolved tickets to reopen.");
    //        return;
    //    }

    //    Ticket ticket = resolvedStack.Pop();

    //    ticket.Status = "Pending";

    //    pendingQueue.Enqueue(ticket);

    //    Console.WriteLine("\n--- Ticket Reopened ---");
    //    Console.WriteLine($"Ticket ID: {ticket.TicketId}");
    //    Console.WriteLine($"Description: {ticket.Description}");
    //    Console.WriteLine($"Status: {ticket.Status}");
    //}
    //static void DisplayTicketCounts(Queue<Ticket> pendingQueue,
    //                            Stack<Ticket> resolvedStack)
    //{
    //    Console.WriteLine("\n--- Ticket Counts ---");

    //    Console.WriteLine($"Pending Tickets: {pendingQueue.Count}");
    //    Console.WriteLine($"Resolved Tickets: {resolvedStack.Count}");

    //    Console.WriteLine($"Total Tickets: {pendingQueue.Count + resolvedStack.Count}");
    //}

    //Exercise 4
    //static void RegisterParticipant(
    //Dictionary<string, HashSet<string>> courses,
    //string course, string participant)
    //{
    //    if (!courses.ContainsKey(course))
    //    {
    //        Console.WriteLine("Course not found.");
    //        return;
    //    }

    //    if (courses[course].Add(participant))
    //    {
    //        Console.WriteLine("Participant registered successfully.");
    //    }
    //    else
    //    {
    //        Console.WriteLine("Participant already registered.");
    //    }
    //}
    //static void RemoveParticipant(
    //Dictionary<string, HashSet<string>> courses,
    //string course, string participant)
    //{
    //    if (!courses.ContainsKey(course))
    //    {
    //        Console.WriteLine("Course not found.");
    //        return;
    //    }

    //    if (courses[course].Remove(participant))
    //    {
    //        Console.WriteLine("Participant removed successfully.");
    //    }
    //    else
    //    {
    //        Console.WriteLine("Participant not found in this course.");
    //    }
    //}

    //static void DisplayUniqueParticipants(
    //Dictionary<string, HashSet<string>> courses)
    //{
    //    HashSet<string> uniqueParticipants = new HashSet<string>();

    //    foreach (var course in courses)
    //    {
    //        uniqueParticipants.UnionWith(course.Value);
    //    }

    //    Console.WriteLine("\n--- Unique Participants ---");

    //    foreach (string participant in uniqueParticipants)
    //    {
    //        Console.WriteLine(participant);
    //    }
    //}

    //static void CommonParticipants(Dictionary<string, HashSet<string>> courses)
    //{
    //    HashSet<string> common = new HashSet<string>(courses["C#"]);

    //    common.IntersectWith(courses["Angular"]);

    //    Console.WriteLine("Participants attending both C# and Angular:");

    //    foreach (string name in common)
    //    {
    //        Console.WriteLine(name);
    //    }
    //}

    //static void AllCourseParticipants(Dictionary<string, HashSet<string>> courses)
    //{
    //    HashSet<string> common = new HashSet<string>(courses["C#"]);

    //    common.IntersectWith(courses["Angular"]);
    //    common.IntersectWith(courses["SQL"]);

    //    Console.WriteLine("Participants attending all three courses:");

    //    foreach (string name in common)
    //    {
    //        Console.WriteLine(name);
    //    }
    //}
    //static void CourseWiseCount(Dictionary<string, HashSet<string>> courses)
    //{
    //    foreach (var course in courses)
    //    {
    //        Console.WriteLine($"{course.Key}: {course.Value.Count}");
    //    }
    //}

    static void TotalUniqueParticipants(Dictionary<string, HashSet<string>> courses)
    {
        HashSet<string> unique = new HashSet<string>();

        foreach (var course in courses)
        {
            unique.UnionWith(course.Value);
        }

        Console.WriteLine($"Total unique participants: {unique.Count}");
    }
    static void Main(string[] args)
    {
        //Exercise1

        //List<Product> products = new List<Product>()
        //{
        //    new Product(101, "Laptop", 55000, 10),
        //    new Product(102, "Mouse", 800, 25),
        //    new Product(103, "Keyboard", 1500, 15),
        //    new Product(104, "Monitor", 12000, 3),
        //    new Product(105, "Webcam", 3000, 2)
        //};
        //Product newProduct = new Product(106, "Headphones", 2500, 8);

        //AddProduct(products, newProduct);
        //Console.WriteLine("\nEnter product ID to search:");
        //int searchId = Convert.ToInt32(Console.ReadLine());

        //SearchProduct(products, searchId);
        //Console.WriteLine("\nEnter product ID to update:");
        //int updateId = Convert.ToInt32(Console.ReadLine());

        //Console.WriteLine("Enter new quantity:");
        //int newQuantity = Convert.ToInt32(Console.ReadLine());

        //UpdateQuantity(products, updateId, newQuantity);

        //Console.WriteLine("\nEnter product ID to remove:");
        //int removeId = Convert.ToInt32(Console.ReadLine());

        //RemoveProduct(products, removeId);

        //Console.WriteLine("\nProducts with quantity below 5:");
        //DisplayLowQuantityProducts(products);

        //CalculateTotalValue(products);

        //Console.WriteLine("\nMost Expensive Product:");
        //DisplayMostExpensiveProduct(products);


        /*Exercise 2
        Dictionary<string, List<Employee>> departments =
    new Dictionary<string, List<Employee>>()
{
    {
        "IT", new List<Employee>()
        {
            new Employee(101, "Rahul", "Developer"),
            new Employee(102, "Priya", "Tester"),
            new Employee(103, "Arjun", "Developer")
        }
    },
    {
        "HR", new List<Employee>()
        {
            new Employee(104, "Sneha", "Manager"),
            new Employee(105, "Kiran", "Recruiter")
        }
    },
    {
        "Operations", new List<Employee>()
        {
            new Employee(106, "Amit", "Executive"),
            new Employee(107, "Neha", "Analyst")
        }
    }
};

        //Console.WriteLine("\nEnter new department name:");
        //string departmentName = Console.ReadLine();

        //AddDepartment(departments, departmentName);
        //Console.WriteLine("\nEnter department name:");
        //string dept = Console.ReadLine();

        //Console.WriteLine("Enter employee ID:");
        //int empId = Convert.ToInt32(Console.ReadLine());

        //Console.WriteLine("Enter employee name:");
        //string empName = Console.ReadLine();

        //Console.WriteLine("Enter designation:");
        //string designation = Console.ReadLine();

        //Employee newEmployee = new Employee(empId, empName, designation);

        //AddEmployee(departments, dept, newEmployee);

        //Console.WriteLine("\nEnter employee ID to search:");
        //int searchId = Convert.ToInt32(Console.ReadLine());

        //SearchEmployee(departments, searchId);

        //Console.WriteLine("\nEnter employee ID to transfer from IT to HR:");
        //int transferId = Convert.ToInt32(Console.ReadLine());

        //TransferEmployee(departments, transferId);

        //Console.WriteLine("\nEmployee count of each department:");
        //DisplayEmployeeCount(departments);

        //Console.WriteLine("\nDepartment with highest employee count:");
        //HighestEmployeeCount(departments);

        //Console.WriteLine("\nTotal number of employees:");
        //TotalEmployees(departments);*/

        //Exercise3

        //Queue<Ticket> pendingTickets = new Queue<Ticket>();
        //Stack<Ticket> resolvedTickets = new Stack<Ticket>();

        //pendingTickets.Enqueue(new Ticket(101, "Password reset", "Pending"));
        //pendingTickets.Enqueue(new Ticket(102, "Network issue", "Pending"));
        //pendingTickets.Enqueue(new Ticket(103, "Software installation", "Pending"));
        //pendingTickets.Enqueue(new Ticket(104, "Printer issue", "Pending"));
        //pendingTickets.Enqueue(new Ticket(105, "Email configuration", "Pending"));

        //AddTicket(pendingTickets, 106, "System slow");

        //ProcessTicket(pendingTickets, resolvedTickets);


        //DisplayPendingTickets(pendingTickets);

        //ViewLatestResolved(resolvedTickets);

        //ReopenTicket(pendingTickets, resolvedTickets);

        //DisplayTicketCounts(pendingTickets, resolvedTickets);


        //Exercise 4

        // Exercise 4 - Training Registration System

        Dictionary<string, HashSet<string>> courses =
            new Dictionary<string, HashSet<string>>()
        {
    { "C#", new HashSet<string> { "Rahul", "Priya", "Amit" } },

    { "Angular", new HashSet<string> { "Priya", "Sneha", "Rahul" } },

    { "SQL", new HashSet<string> { "Amit", "Kiran", "Sneha" } }
        };

        //RegisterParticipant(courses, "C#", "Kiran");
        //RegisterParticipant(courses, "C#", "Rahul");
        //RemoveParticipant(courses, "C#", "Amit");

        //DisplayUniqueParticipants(courses);

        //CommonParticipants(courses);

        //AllCourseParticipants(courses);

        //CourseWiseCount(courses);

        TotalUniqueParticipants(courses);
    }

}