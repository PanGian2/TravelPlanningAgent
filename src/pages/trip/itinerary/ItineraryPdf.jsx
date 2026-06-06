import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image as PDFImage,
} from "@react-pdf/renderer";
import {
  formatDate,
  getFullDayNames,
  getNumberOfDays,
} from "../../../utils/formatDate";

// Define styles for the PDF
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: "Helvetica", // Or your custom font
  },
  dayHeader: {
    fontSize: 24,
    marginBottom: 20,
    borderBottom: "1px solid #ccc",
    paddingBottom: 10,
    fontWeight: "bold",
    textAlign: "center", // Center the day header
    fontFamily: "Times-Roman",
  },

  itineraryItem: {
    marginBottom: 20,
    padding: 15,
    border: "1px solid #eee",
    borderRadius: 8,
    backgroundColor: "#f9f9f9",
    width: "100%", //Important add this line
    pageBreakInside: "avoid",
  },
  innerItineraryItem: {
    // Create a new style for the inner content
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  imageContainer: {
    marginRight: 20,
    flexShrink: 0,
  },
  image: {
    width: 100,
    height: 100,
    objectFit: "cover",
    borderRadius: 5,
  },
  textContainer: {
    flex: 1, // Text container takes up remaining space
    display: "flex",
    flexDirection: "column",
    flexWrap: "wrap",
  },
  textContentContainer: {
    width: "100%", // Restrict the text content to the container width
  },
  itineraryText: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: "Times-Roman",
  },
  itineraryDescription: {
    fontSize: 14,
    marginBottom: 8,
    color: "#555",
    fontFamily: "Times-Roman",
  },
  title: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: "bold",
    fontFamily: "Times-Roman",
  },
  titleContainer: {
    marginBottom: 30,
    textAlign: "center", // Center the title
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10, // Space between main title and subtitle
    fontFamily: "Times-Roman",
  },
  subtitle: {
    fontSize: 16,
    color: "#555", // Example subtitle color
    fontFamily: "Times-Roman",
  },
});

const displayPriceLevel = (priceLevel) => {
  switch (priceLevel) {
    case "PRICE_LEVEL_FREE":
      return "Free";
    case "PRICE_LEVEL_INEXPENSIVE":
      return "€"; // Or "Inexpensive"
    case "PRICE_LEVEL_MODERATE":
      return "€€"; // Or "Moderate"
    case "PRICE_LEVEL_EXPENSIVE":
      return "€€€"; // Or "Expensive"
    case "PRICE_LEVEL_VERY_EXPENSIVE":
      return "€€€€"; // Or "Very Expensive"
    default:
      return "";
  }
};
// Sample PDF layout component
export const ItineraryPDF = ({ itineraries, trip }) => {
  const departDate = trip.depart_date;
  const returnDate = trip.return_date;
  const days = getNumberOfDays(departDate, returnDate);
  const dayNames = getFullDayNames(departDate, returnDate);
  const dailyItineraries = [];
  for (let i = 0; i <= days; i++) {
    const itinerariesForDay = itineraries
      .filter((itinerary) => itinerary.day_number === i + 1)
      .sort((a, b) => a.position - b.position);
    dailyItineraries.push(itinerariesForDay);
  }
  return (
    <Document>
      {dailyItineraries.map((itinerariesForDay, dayIndex) => (
        <Page key={dayIndex} size="A4" style={styles.page}>
          {dayIndex === 0 && ( // Conditionally render the title only on the first page
            <View style={styles.titleContainer}>
              {/* Add a container for styling */}
              <Text style={styles.mainTitle}>Trip to {trip?.destination}</Text>
              <Text style={styles.subtitle}>
                {formatDate(departDate)} - {formatDate(returnDate)}
              </Text>
            </View>
          )}
          <Text style={styles.dayHeader}>{dayNames[dayIndex]}</Text>

          {itinerariesForDay.map((itinerary, itineraryIndex) => (
            <View
              key={itineraryIndex}
              style={styles.itineraryItem}
              wrap={false}
            >
              <View style={styles.innerItineraryItem}>
                {itinerary.activity.img && ( // Conditional image rendering
                  <View style={styles.imageContainer}>
                    <PDFImage
                      style={styles.image}
                      src={itinerary.activity.img}
                    />
                  </View>
                )}

                <View style={styles.textContainer}>
                  <Text style={styles.title}>{itinerary.activity.name}</Text>
                  <Text style={styles.itineraryDescription}>
                    {itinerary.description || itinerary.activity.description}
                  </Text>
                  <Text style={styles.itineraryText}>
                    Address: {itinerary.activity.address}
                  </Text>
                  {itinerary.start_time && itinerary.end_time && (
                    <View>
                      <Text style={styles.itineraryText}>
                        Time:{" "}
                        {itinerary.start_time.substring(0, 5) ||
                          "Not specified"}{" "}
                        -{" "}
                        {itinerary.end_time.substring(0, 5) || "Not specified"}
                      </Text>
                    </View>
                  )}
                  {itinerary.activity.price_level && (
                    <Text style={styles.itineraryText}>
                      Price: {displayPriceLevel(itinerary.activity.price_level)}
                    </Text>
                  )}
                </View>
              </View>
            </View>
          ))}
        </Page>
      ))}
    </Document>
  );
};
