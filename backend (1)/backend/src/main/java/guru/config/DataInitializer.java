package guru.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import guru.model.Doctor;
import guru.model.DoctorManager;
import guru.model.HealthUser;
import guru.model.HealthUserManager;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private DoctorManager doctorManager;

    @Autowired
    private HealthUserManager userManager;

    @Override
    public void run(String... args) throws Exception {
        // Initialize sample doctors
        initializeDoctors();

        // Initialize sample users
        initializeUsers();
    }

    private void initializeDoctors() {
        // Check if doctors already exist
        if (doctorManager.getAllDoctors().isEmpty()) {
            // Add sample doctors
            Doctor doctor1 = new Doctor();
            doctor1.setFullname("Dr. Sarah Johnson");
            doctor1.setEmail("sarah.johnson@hospital.com");
            doctor1.setPhone("9876543210");
            doctor1.setDepartment("Cardiology");
            doctor1.setStatus(Doctor.Status.AVAILABLE);
            doctorManager.addDoctor(doctor1);

            Doctor doctor2 = new Doctor();
            doctor2.setFullname("Dr. Michael Chen");
            doctor2.setEmail("michael.chen@hospital.com");
            doctor2.setPhone("9876543211");
            doctor2.setDepartment("Neurology");
            doctor2.setStatus(Doctor.Status.AVAILABLE);
            doctorManager.addDoctor(doctor2);

            Doctor doctor3 = new Doctor();
            doctor3.setFullname("Dr. Emily Rodriguez");
            doctor3.setEmail("emily.rodriguez@hospital.com");
            doctor3.setPhone("9876543212");
            doctor3.setDepartment("Pediatrics");
            doctor3.setStatus(Doctor.Status.AVAILABLE);
            doctorManager.addDoctor(doctor3);

            Doctor doctor4 = new Doctor();
            doctor4.setFullname("Dr. David Kim");
            doctor4.setEmail("david.kim@hospital.com");
            doctor4.setPhone("9876543213");
            doctor4.setDepartment("Orthopedics");
            doctor4.setStatus(Doctor.Status.AVAILABLE);
            doctorManager.addDoctor(doctor4);

            System.out.println("Sample doctors initialized successfully!");
        }
    }

    private void initializeUsers() {
        try {
            // Check if users already exist
            if (userManager.getAllUsers().isEmpty()) {
                System.out.println("Initializing sample users...");

                // Add sample users
                HealthUser admin = new HealthUser();
                admin.setFullname("System Administrator");
                admin.setEmail("admin@hospital.com");
                admin.setPassword("admin123");
                admin.setRole(1); // Admin

                HealthUser doctor = new HealthUser();
                doctor.setFullname("Dr. John Smith");
                doctor.setEmail("doctor@hospital.com");
                doctor.setPassword("doctor123");
                doctor.setRole(2); // Doctor

                HealthUser patient = new HealthUser();
                patient.setFullname("John Doe");
                patient.setEmail("patient@hospital.com");
                patient.setPassword("patient123");
                patient.setRole(3); // Patient

                String adminResult = userManager.addUSer(admin);
                String doctorResult = userManager.addUSer(doctor);
                String patientResult = userManager.addUSer(patient);

                System.out.println("Admin creation result: " + adminResult);
                System.out.println("Doctor creation result: " + doctorResult);
                System.out.println("Patient creation result: " + patientResult);
                System.out.println("Sample users initialized successfully!");
            } else {
                System.out.println("Users already exist, skipping initialization");
            }
        } catch (Exception e) {
            System.err.println("Error initializing users: " + e.getMessage());
            e.printStackTrace();
        }
    }
}