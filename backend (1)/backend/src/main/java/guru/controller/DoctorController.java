package guru.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import guru.model.Doctor;
import guru.model.DoctorManager;
import guru.model.HealthUser;
import guru.model.HealthUserManager;
import javax.servlet.http.HttpServletRequest;


@RestController
@RequestMapping("/doctors")
public class DoctorController {
	@Autowired
	DoctorManager dm;
	@Autowired
	HealthUserManager um;
	@PostMapping("/add")
	   public String addDoctor(@RequestBody Doctor doctor, HttpServletRequest request) {
	       String userEmail = (String) request.getAttribute("userEmail");
	       if (userEmail == null) {
	           return "401::Unauthorized";
	       }
	       HealthUser user = um.getUserByEmail(userEmail);
	       if (user == null || user.getRole() != 1) {
	           return "403::Forbidden: Admin access required";
	       }
	       return dm.addDoctor(doctor);
	   }
	
	@GetMapping("/list")
	public List<Doctor> getDoctorList() {
	    return dm.getAllDoctors();
	}
	
	@GetMapping("/update/{id}")
	public Doctor getDoctorById(@PathVariable("id") Long id) {
	    return dm.getDoctorById(id);
	}

	@PutMapping("/update/{id}")
	public String updateDoctor(@PathVariable("id") Long id, @RequestBody Doctor doctor) {
	    return dm.updateDoctor(id, doctor);
	}

	@DeleteMapping("/delete/{id}")
	public String deletedoctor(@PathVariable("id") Long id) {
		return dm.deletedoctordetails(id);
	}


}
