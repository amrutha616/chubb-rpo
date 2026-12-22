using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    class ReportService
    {
        public void GenerateReport(IReport report)
        {
            report.Generate();
        }
    }
}