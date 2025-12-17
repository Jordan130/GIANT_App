const procedures = {
  powerOutage: {
    title: "⚡ Power Outage",
    sections: [
      {
        heading: "Immediate Actions",
        steps: [
          "Enter compressor room and turn off yellow breakers",
          "Ensure generator is running",
          "Check switch gear to determine cause",
          "Ensure front end is running",
          "Stop production in perishable departments"
        ]
      },
      {
        heading: "Assess & Notify",
        steps: [
          "Determine if outage is only our building",
          "Contact MedEd and report incident",
          "Contact Store Manager",
          "Contact Regional Director"
        ]
      },
      {
        heading: "Product Protection",
        steps: [
          "Locate power outage kit",
          "Cover high-risk refrigerated cases",
          "Block off frozen foods",
          "Ensure no refrigerated doors are opened",
          "Monitor temperatures every 30 minutes"
        ]
      },
      {
        heading: "If Needed",
        steps: [
          "Begin dry ice use",
          "Contact Maintenance Supervisor (Mark Nye)"
        ]
      }
    ]
  },

  fire: {
    title: "🔥 Fire Emergency",
    sections: [
      {
        heading: "Immediate Actions",
        steps: [
          "Pull fire alarm if not already activated",
          "Call 911 immediately",
          "Evacuate customers and team members",
          "Do NOT attempt to fight fire unless trained"
        ]
      },
      {
        heading: "During Evacuation",
        steps: [
          "Direct customers to nearest exit",
          "Ensure all departments are cleared",
          "Meet at designated assembly area"
        ]
      },
      {
        heading: "After",
        steps: [
          "Account for all team members",
          "Notify Store Manager and Regional Director",
          "Do not re-enter until cleared by authorities"
        ]
      }
    ]
  },

  injuredCustomer: {
    title: "🚑 Injured Customer",
    sections: [
      {
        heading: "Initial Response",
        steps: [
          "Assess the situation and check on customer",
          "Determine if 911 is necessary",
          "If refused, customer may still refuse upon arrival"
        ]
      },
      {
        heading: "Scene Safety",
        steps: [
          "Do NOT clean the area",
          "Place yellow cones around incident",
          "Take notes: location, floor condition, footwear, lighting"
        ]
      },
      {
        heading: "Documentation",
        steps: [
          "Obtain customer name and phone number",
          "NEVER admit guilt or promise anything",
          "Take photos after customer leaves",
          "Collect team member statements",
          "Complete digital incident intake form",
          "If ambulance used, call John Gunning"
        ]
      }
    ]
  },

  injuredTeamMember: {
    title: "🧑‍⚕️ Injured Team Member",
    sections: [
      {
        heading: "Immediate Actions",
        steps: [
          "Assess injury and provide assistance",
          "Call 911 if necessary",
          "Do NOT clean incident area immediately"
        ]
      },
      {
        heading: "Next Steps",
        steps: [
          "Escort associate to office if no ambulance",
          "Call Nurse Triage Line",
          "Follow nurse instructions with associate"
        ]
      },
      {
        heading: "Documentation",
        steps: [
          "Complete digital incident intake form",
          "Notify store leadership"
        ]
      }
    ]
  },

  chemicalSpill: {
    title: "☣️ Chemical Spill",
    sections: [
      {
        heading: "Immediate Actions",
        steps: [
          "Isolate the area immediately",
          "Keep customers and team members away",
          "Identify chemical if possible"
        ]
      },
      {
        heading: "Cleanup",
        steps: [
          "Use proper PPE from spill kit",
          "Follow SDS instructions",
          "Dispose of materials properly"
        ]
      },
      {
        heading: "If Needed",
        steps: [
          "Call HazMat if required",
          "Notify Store Manager and Regional Director"
        ]
      }
    ]
  },

  bodilyFluids: {
    title: "🧼 Bodily Fluids Cleanup",
    sections: [
      {
        heading: "Safety First",
        steps: [
          "Block off the area",
          "Put on gloves and PPE",
          "Use bodily fluid cleanup kit"
        ]
      },
      {
        heading: "Cleanup",
        steps: [
          "Absorb fluids using kit materials",
          "Disinfect area thoroughly",
          "Dispose of waste per procedure"
        ]
      },
      {
        heading: "After",
        steps: [
          "Wash hands thoroughly",
          "Remove barricades once safe"
        ]
      }
    ]
  },

  recalls: {
    title: "🚨 Recalls",
    sections: [
      {
        heading: "Immediate Review",
        steps: [
          "Review shelves for on-hand product",
          "Check backroom, flyovers, displays",
          "Check with Direct",
          "Use CAO to find additional inventory"
        ]
      },
      {
        heading: "Actions",
        steps: [
          "Place recall sign on shelf",
          "Notify other management",
          "Complete recall notice within 2 hours",
          "Discard Class 1 recalls into trash compactor"
        ]
      },
      {
        heading: "Documentation",
        steps: [
          "Complete recall notice online",
          "Update Google Doc confirming completion",
          "Print notice for recall binder",
          "Place second copy with product in manager office",
          "Call Store 6300 (Red Lion)"
        ]
      }
    ]
  },

  closingManager: {
    title: "🔒 Store Closing – Manager",
    sections: [
      {
        heading: "Final Checks",
        steps: [
          "WIBIs complete",
          "Pin pads secured",
          "Temperature checks completed",
          "Gas station checked",
          "Security check (doors, alarms, hydrants)",
          "Breakroom cleaned"
        ]
      }
    ]
  }
};
