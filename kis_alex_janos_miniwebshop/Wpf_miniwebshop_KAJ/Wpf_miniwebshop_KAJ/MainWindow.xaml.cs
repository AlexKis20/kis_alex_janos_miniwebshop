using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;
using NetworkHelper;

namespace Wpf_miniwebshop_KAJ
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class MainWindow : Window
    {
        List<webshop> termek = new List<webshop>();
        public MainWindow()
        {
            InitializeComponent();
            DataGridFeltolt();
        }

        private void DataGridFeltolt()
        {
            string url = "http://localhost:3000/products";
            termek = Backend.GET(url).Send().As<List<webshop>>();
            
            
        }

        private void btn_frissites_Click(object sender, RoutedEventArgs e)
        {
            DataGridFeltolt();
        }

        private void btn_szures_Click(object sender, RoutedEventArgs e)
        {

        }

        private void ProductsGrid_SelectedCellsChanged(object sender, SelectedCellsChangedEventArgs e)
        {

        }

        private void CheckBox_Checked(object sender, RoutedEventArgs e)
        {

        }

        private void btn_ujhozzaad_Click(object sender, RoutedEventArgs e)
        {
            var newtermek = new
            {
                name = Name,
                price = Price,
                category=Category,
                inStock=InStock,


            };
            string url = "http://localhost:3000/termekfel";
            try
            {
                Backend.POST(url).Body(newtermek).Send();
                MessageBox.Show("Sikeres hozzáadás", "Termék sikeresen hozzáadva!", MessageBoxButton.OK, MessageBoxImage.Information);
                name = "";

            }
            catch (Exception)
            {

                throw;
            }
        }

        private void btn_modositas_Click(object sender, RoutedEventArgs e)
        {

        }

        private void btn_torles_Click(object sender, RoutedEventArgs e)
        {

        }
    }
}
