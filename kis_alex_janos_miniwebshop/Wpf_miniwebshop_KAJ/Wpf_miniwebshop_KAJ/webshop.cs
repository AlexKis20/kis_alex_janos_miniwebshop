using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Wpf_miniwebshop_KAJ
{
    internal class webshop
    {
        public webshop(int id, string name, double price, string category, int inStock)
        {
            Id = id;
            Name = name;
            Price = price;
            Category = category;
            InStock = inStock;
        }

        public int Id { get; set; }
        public string Name { get; set; }
        public double Price { get; set; }
        public string Category { get; set; }
        public int InStock { get; set; }
    }
}
