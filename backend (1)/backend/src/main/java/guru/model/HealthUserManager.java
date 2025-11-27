package guru.model;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import guru.repository.HealthUsersRepository;






@Service
public class HealthUserManager {
	
	@Autowired
	HealthUsersRepository UR;
	@Autowired
	HealthEmailManager EM;
	@Autowired
	TokenManager jwt;
	public String addUSer(HealthUser U) 
	{
		if(UR.validateEmail(U.getEmail())>0)
			return "401::email id exist";
		
		UR.save(U);
		return "200::Registration done successfully";
	}
	
	public String changePassword(String email) {
		HealthUser U=UR.findById(email).get();
		 String message=String.format("dear %s,\n\n\n pass word is: %s",U.getFullname(),U.getPassword());
		return EM.tOMail(U.getEmail(),"Health Appointment system recover password", message);
	}
	public String CheckCredentials(String email,String password)
	{
		if(UR.CheckCredentials(email, password)>0)
		{
			HealthUser user = UR.findById(email).get();
			String token=jwt.createToken(email);
			return "200::"+token+"::"+user.getRole();
		}
		return "401:: invalid credentials";
	}
	
	public String getFullname(String token) {
		String email=jwt.checkToken(token);
		if(email.equals("401"))
		{
			return "401::Token expired";
		}else
		{
			HealthUser u=UR.findById(email).get();
			return u.getFullname();
		}

	}

	public Integer getUserRole(String token) {
		String email=jwt.checkToken(token);
		if(email.equals("401"))
		{
			return -1; // Invalid token
		}else
		{
			HealthUser u=UR.findById(email).get();
			return u.getRole();
		}
	}

	public List<HealthUser> getAllUsers() {
		return UR.findAll();
	}

	public HealthUser getUserByEmail(String email) {
		return UR.findById(email).orElse(null);
	}

	public String updateUser(String email, HealthUser updatedUser) {
		try {
			HealthUser existing = UR.findById(email).orElse(null);
			if (existing == null) {
				return "404::User not found";
			}
			existing.setFullname(updatedUser.getFullname());
			existing.setPassword(updatedUser.getPassword());
			existing.setRole(updatedUser.getRole());
			UR.save(existing);
			return "200::User updated successfully";
		} catch (Exception e) {
			return "401::" + e.getMessage();
		}
	}

	public String deleteUser(String email) {
		try {
			if (!UR.existsById(email)) {
				return "404::User not found";
			}
			UR.deleteById(email);
			return "200::User deleted successfully";
		} catch (Exception e) {
			return "401::" + e.getMessage();
		}
	}


}
