package guru.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

@Entity
@Table(name="healthroles")
public class HealthRoles {
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	@Column(name="id")
	Long id;
	@Column(name="role")
	int role;
	@ManyToOne
	@JoinColumn(name="mid")
	HealthMenus menus;
	public Long getId() 
	{
		return id;
	}
	public void setId(Long id) 
	{
		this.id = id;
	}
	public int getRole() 
	{
		return role;
	}
	public void setRole(int role) 
	{
		this.role = role;
	}
	public HealthMenus getMenus() 
	{
		return menus;
	}
	public void setMenus(HealthMenus menus) 
	{
		this.menus = menus;
	}
	

}
