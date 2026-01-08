// /**
//  * Extract locality from address string
//  */
// const extractLocality = (address = "", city = "") => {
//   if (!address) return city || "";

//   const parts = address.split(",").map(p => p.trim());
//   if (parts.length >= 2 && parts[1]) return parts[1];
//   return parts[0] || city || "";
// };

// export const getAllProperties = async (req, res) => {
//   try {
//     const { location, developer, type, bhk } = req.query;

//     const response = await fetch(
//       `${process.env.BLINDERSOE_BASE_URL}/projects`,
//       {
//         headers: {
//           "X-Publishable-Key": process.env.BLINDERSOE_PUBLISHABLE_KEY,
//           "X-Secret-Key": process.env.BLINDERSOE_SECRET_KEY,
//           Accept: "application/json",
//         },
//       }
//     );

//     if (!response.ok) {
//       throw new Error(`External API failed: ${response.status}`);
//     }

//     const result = await response.json();
//     const projects = result?.data || [];

//     let properties = projects
//       .map((p) => {
//         const lat = Number(p.latitude);
//         const lng = Number(p.longitude);
//         if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

//         return {
//           id: p.id,
//           propertyType: p.property_type || p.name || "Property",
//           bhk: p.bhk ? String(p.bhk) : "",
//           description: p.description || "",
//           address: p.address || "",
//           locality: extractLocality(p.address, p.city?.name),
//           city: p.city?.name || "",
//           state: p.city?.state || "",
//           lat,
//           lng,
//           image: p.image_url || "",
//           developer: p.developer || "Developer",
//           status: p.status_text || "",
//           type: "buy",
//           createdAt: p.created_at,
//         };
//       })
//       .filter(Boolean);

//     /* ---------- FILTERING ---------- */
//     if (location) {
//       const q = location.toLowerCase();
//       properties = properties.filter(p =>
//         `${p.city} ${p.locality} ${p.propertyType}`
//           .toLowerCase()
//           .includes(q)
//       );
//     }

//     if (developer) {
//       properties = properties.filter(p => p.developer === developer);
//     }

//     if (type) {
//       properties = properties.filter(p => p.propertyType === type);
//     }

//     if (bhk) {
//       properties = properties.filter(p => p.bhk === bhk);
//     }

//     res.status(200).json({
//       success: true,
//       count: properties.length,
//       data: properties,
//     });
//   } catch (error) {
//     console.error("getAllProperties error:", error.message);
//     res.status(500).json({
//       success: false,
//       message: "Failed to load properties",
//     });
//   }
// };


// export const getPropertyById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const response = await fetch(
//       `${process.env.BLINDERSOE_BASE_URL}/projects/${id}`,
//       {
//         headers: {
//           "X-Publishable-Key": process.env.BLINDERSOE_PUBLISHABLE_KEY,
//           "X-Secret-Key": process.env.BLINDERSOE_SECRET_KEY,
//           Accept: "application/json",
//         },
//       }
//     );

//     if (!response.ok) {
//       return res.status(404).json({ success: false, message: "Property not found" });
//     }

//     const p = (await response.json())?.data;

//     const property = {
//       id: p.id,
//       propertyType: p.property_type || p.name,
//       bhk: p.bhk ? String(p.bhk) : "",
//       description: p.description || "",
//       address: p.address || "",
//       locality: extractLocality(p.address, p.city?.name),
//       city: p.city?.name || "",
//       state: p.city?.state || "",
//       lat: Number(p.latitude),
//       lng: Number(p.longitude),
//       image: p.image_url || "",
//       developer: p.developer || "",
//       status: p.status_text || "",
//       createdAt: p.created_at,
//     };

//     res.json({ success: true, data: property });
//   } catch (error) {
//     console.error("getPropertyById error:", error.message);
//     res.status(500).json({ success: false, message: "Failed to load property" });
//   }
// };


/**
 * Extract locality from address string
 */
/**
 * Extract locality from address string
 */
const extractLocality = (address = "", city = "") => {
  if (!address) return city || "";
  const parts = address.split(",").map(p => p.trim());
  if (parts.length >= 2 && parts[1]) return parts[1];
  return parts[0] || city || "";
};

/* ---------------- GET ALL PROPERTIES ---------------- */
export const getAllProperties = async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.BLINDERSOE_BASE_URL}/projects`,
      {
        headers: {
          "X-Publishable-Key": process.env.BLINDERSOE_PUBLISHABLE_KEY,
          "X-Secret-Key": process.env.BLINDERSOE_SECRET_KEY,
          Accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`External API failed`);
    }

    const result = await response.json();
    const projects = result?.data || [];

    const properties = projects
      .map(p => {
        const lat = Number(p.latitude);
        const lng = Number(p.longitude);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

        return {
          id: p.id,
          propertyType: p.property_type || p.name || "Property",
          bhk: p.bhk ? String(p.bhk) : "",
          description: p.description || "",
          address: p.address || "",
          locality: extractLocality(p.address, p.city?.name),
          city: p.city?.name || "",
          state: p.city?.state || "",
          lat,
          lng,
          image: p.image_url || "",
          developer: p.developer || "Developer",
          status: p.status_text || "",
          createdAt: p.created_at,
        };
      })
      .filter(Boolean);

    res.json({ success: true, data: properties });
  } catch (error) {
    console.error("getAllProperties error:", error);
    res.status(500).json({ success: false });
  }
};

/* ---------------- GET PROPERTY BY ID ---------------- */
export const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    // First try the direct API
    let response = await fetch(
      `${process.env.BLINDERSOE_BASE_URL}/projects/${id}`,
      {
        headers: {
          "X-Publishable-Key": process.env.BLINDERSOE_PUBLISHABLE_KEY,
          "X-Secret-Key": process.env.BLINDERSOE_SECRET_KEY,
          Accept: "application/json",
        },
      }
    );

    let p = (await response.json())?.data;

    // Fallback: if direct API fails, fetch all projects and find by id
    if (!p) {
      console.warn(`Property ${id} not found via direct API, checking all projects`);
      response = await fetch(
        `${process.env.BLINDERSOE_BASE_URL}/projects`,
        {
          headers: {
            "X-Publishable-Key": process.env.BLINDERSOE_PUBLISHABLE_KEY,
            "X-Secret-Key": process.env.BLINDERSOE_SECRET_KEY,
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) return res.status(404).json({ success: false, message: "Property not found" });

      const projects = (await response.json())?.data || [];
      p = projects.find((proj) => String(proj.id) === String(id));
    }

    if (!p) return res.status(404).json({ success: false, message: "Property not found" });

    const property = {
      id: p.id,
      propertyType: p.property_type || p.name || "Property",
      bhk: p.bhk ? String(p.bhk) : "",
      description: p.description || "",
      address: p.address || "",
      locality: extractLocality(p.address, p.city?.name),
      city: p.city?.name || "",
      state: p.city?.state || "",
      lat: Number(p.latitude) || null,
      lng: Number(p.longitude) || null,
      image: p.image_url || "",
      developer: p.developer || "",
      status: p.status_text || "",
      createdAt: p.created_at,
    };

    res.json({ success: true, data: property });
  } catch (error) {
    console.error("getPropertyById error:", error.message);
    res.status(500).json({ success: false, message: "Failed to load property" });
  }
};
